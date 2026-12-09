import { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Undo2,
  Volume2,
  VolumeX,
  Check,
  Scissors,
} from 'lucide-react';
import {
  CRAFT_PATTERNS,
  CraftPatternId,
  BuiltCraftModel,
  buildCraftModel,
  createCraftScissorsRig,
  CraftScissorsRig,
} from './three/paperCutModels';
import {
  createContactShadowTexture,
  createCuttingMatTexture,
  createNewspaperTexture,
  createWoodDeskTexture,
} from './three/paperTextures';

function playScissorSnipSound(isComplete: boolean) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    const playSnip = (offsetSec: number, freq: number) => {
      const duration = 0.085;
      const bufferSize = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        const env = Math.pow(1 - i / bufferSize, 1.5);
        data[i] = (Math.random() * 2 - 1) * env * 0.35;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = freq;
      filter.Q.value = 2.2;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.28, ctx.currentTime + offsetSec);
      gain.gain.exponentialRampToValueAtTime(
        0.01,
        ctx.currentTime + offsetSec + duration
      );

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(ctx.currentTime + offsetSec);
    };

    playSnip(0, 2400);
    playSnip(0.16, 2650);
    if (isComplete) {
      playSnip(0.32, 2900);
    }

    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 600);
  } catch {
    // Ignore audio errors if blocked
  }
}

function samplePolyline(
  pts: THREE.Vector3[],
  t: number,
  outPos: THREE.Vector3,
  outDir: THREE.Vector3
) {
  if (pts.length < 2) {
    outPos.copy(pts[0] ?? new THREE.Vector3());
    outDir.set(0, 0, -1);
    return;
  }
  const segCount = pts.length - 1;
  const scaled = THREE.MathUtils.clamp(t, 0, 1) * segCount;
  const segIdx = Math.min(segCount - 1, Math.floor(scaled));
  const localT = scaled - segIdx;
  const a = pts[segIdx];
  const b = pts[segIdx + 1];
  outPos.lerpVectors(a, b, localT);
  outDir.subVectors(b, a).normalize();
}

export default function PaperFoldWorkspace() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [patternId, setPatternId] = useState<CraftPatternId>('tree');
  const [cutCount, setCutCount] = useState(0);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [webglError, setWebglError] = useState(false);

  const patternSpec = CRAFT_PATTERNS[patternId];
  const totalSteps = patternSpec.steps.length;
  const isCompleted = cutCount >= totalSteps;
  const activeStepMeta = !isCompleted ? patternSpec.steps[cutCount] : null;

  const cutCountRef = useRef(0);
  const soundEnabledRef = useRef(soundEnabled);
  const hoveredStepRef = useRef<number | null>(null);
  const craftModelRef = useRef<BuiltCraftModel | null>(null);
  const scissorsRigRef = useRef<CraftScissorsRig | null>(null);
  const paperMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const requestRenderRef = useRef<() => void>(() => {});
  const cameraPresetTargetRef = useRef<{
    pos: THREE.Vector3;
    target: THREE.Vector3;
  } | null>(null);
  const maxAnisotropyRef = useRef(4);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    cutCountRef.current = cutCount;
    const model = craftModelRef.current;
    if (model) {
      model.steps.forEach((s, idx) => {
        s.cut = idx < cutCount;
        if (!s.cut) {
          s.cutProgress = 0;
        }
        s.highlightGroup.visible = idx === cutCount;
      });
      model.finishingGroup.visible = cutCount >= model.steps.length;
      requestRenderRef.current();
    }
  }, [cutCount]);

  // Rebuild craft model when switching between Tree & Star
  useEffect(() => {
    const scene = sceneRef.current;
    const mat = paperMatRef.current;
    if (!scene || !mat) return;

    if (craftModelRef.current) {
      scene.remove(craftModelRef.current.root);
      craftModelRef.current.dispose();
    }

    const nextModel = buildCraftModel(patternId, mat);
    nextModel.steps.forEach((s, idx) => {
      s.cut = false;
      s.cutProgress = 0;
      s.scrapProgress = 0;
      s.highlightGroup.visible = idx === 0;
    });
    nextModel.finishingGroup.visible = false;
    scene.add(nextModel.root);
    craftModelRef.current = nextModel;
    cutCountRef.current = 0;
    setCutCount(0);
    setHoveredStep(null);
    requestRenderRef.current();
  }, [patternId]);

  const triggerCutStep = useCallback(
    (stepIdx: number) => {
      setCutCount((prev) => {
        if (stepIdx !== prev || prev >= totalSteps) return prev;
        const next = prev + 1;
        if (soundEnabledRef.current) {
          playScissorSnipSound(next >= totalSteps);
        }
        return next;
      });
    },
    [totalSteps]
  );

  const triggerCutRef = useRef(triggerCutStep);
  useEffect(() => {
    triggerCutRef.current = triggerCutStep;
  }, [triggerCutStep]);

  const handleUndo = () => {
    setCutCount((prev) => Math.max(0, prev - 1));
  };

  const handleReset = () => {
    setCutCount(0);
    cameraPresetTargetRef.current = {
      pos: new THREE.Vector3(0.35, 4.5, 3.35),
      target: new THREE.Vector3(0, 0.05, 0),
    };
    requestRenderRef.current();
  };

  const handlePresetView = (view: 'top' | 'craft' | 'angle') => {
    if (view === 'top') {
      cameraPresetTargetRef.current = {
        pos: new THREE.Vector3(0, 5.2, 0.55),
        target: new THREE.Vector3(0, 0, 0),
      };
    } else if (view === 'angle') {
      cameraPresetTargetRef.current = {
        pos: new THREE.Vector3(2.85, 2.85, 3.2),
        target: new THREE.Vector3(0, 0.08, 0),
      };
    } else {
      cameraPresetTargetRef.current = {
        pos: new THREE.Vector3(0.35, 4.5, 3.35),
        target: new THREE.Vector3(0, 0.05, 0),
      };
    }
    requestRenderRef.current();
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 620;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
    );
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    maxAnisotropyRef.current = renderer.capabilities.getMaxAnisotropy();

    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    const handleContextRestored = () => {
      setWebglError(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener(
      'webglcontextrestored',
      handleContextRestored
    );

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#EAE5DA');
    scene.fog = new THREE.Fog('#EAE5DA', 11, 24);
    sceneRef.current = scene;

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 40);
    camera.position.set(0.35, 4.5, 3.35);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.maxPolarAngle = Math.PI * 0.46;
    controls.minDistance = 2.4;
    controls.maxDistance = 8.4;
    controls.target.set(0, 0.05, 0);

    // Warm Holiday Studio Lighting Rig
    const hemi = new THREE.HemisphereLight('#DCE6EE', '#7A6348', 0.85);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight('#FFF1D6', 1.65);
    keyLight.position.set(3.8, 6.4, 2.8);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -4.5;
    keyLight.shadow.camera.right = 4.5;
    keyLight.shadow.camera.top = 4.5;
    keyLight.shadow.camera.bottom = -4.5;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 16;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#E6F0EC', 0.55);
    rimLight.position.set(-4.2, 3.5, -3.5);
    scene.add(rimLight);

    // Oak Workbench + Spruce Cutting Mat + Contact Shadow
    const deskTex = createWoodDeskTexture(maxAnisotropyRef.current);
    const deskGeo = new THREE.BoxGeometry(16, 0.16, 12);
    const deskMat = new THREE.MeshStandardMaterial({
      map: deskTex,
      roughness: 0.82,
      metalness: 0.02,
    });
    const deskMesh = new THREE.Mesh(deskGeo, deskMat);
    deskMesh.position.set(0, -0.11, 0);
    deskMesh.receiveShadow = true;
    scene.add(deskMesh);

    const matTex = createCuttingMatTexture(maxAnisotropyRef.current);
    const cuttingMatGeo = new THREE.BoxGeometry(5.2, 0.03, 4.6);
    const cuttingMatMaterial = new THREE.MeshStandardMaterial({
      map: matTex,
      roughness: 0.9,
      metalness: 0.02,
    });
    const cuttingMatMesh = new THREE.Mesh(cuttingMatGeo, cuttingMatMaterial);
    cuttingMatMesh.position.set(0, -0.015, 0);
    cuttingMatMesh.receiveShadow = true;
    scene.add(cuttingMatMesh);

    const contactTex = createContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(3.8, 3.8);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: contactTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.42,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, 0.004, 0);
    scene.add(shadowPlane);

    // Festive Workshop Props (Crimson Twine Spool + Holly Sprig)
    const propsGroup = new THREE.Group();

    const spoolGroup = new THREE.Group();
    const flangeGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.035, 24);
    const flangeMat = new THREE.MeshStandardMaterial({
      color: 0x8f6b43,
      roughness: 0.75,
    });
    const botFlange = new THREE.Mesh(flangeGeo, flangeMat);
    botFlange.position.y = 0.0175;
    botFlange.castShadow = true;
    const topFlange = new THREE.Mesh(flangeGeo, flangeMat);
    topFlange.position.y = 0.44;
    topFlange.castShadow = true;
    const twineCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, 0.39, 24),
      new THREE.MeshStandardMaterial({ color: 0x9e2a2b, roughness: 0.88 })
    );
    twineCore.position.y = 0.23;
    twineCore.castShadow = true;
    spoolGroup.add(botFlange, topFlange, twineCore);
    spoolGroup.position.set(2.15, 0.0, -1.72);
    propsGroup.add(spoolGroup);

    const hollyGroup = new THREE.Group();
    const leafGeo = new THREE.ConeGeometry(0.13, 0.42, 4);
    const leafMat = new THREE.MeshStandardMaterial({
      color: 0x1b4d36,
      roughness: 0.65,
    });
    const leaf1 = new THREE.Mesh(leafGeo, leafMat);
    leaf1.rotation.set(Math.PI / 2, 0, 0.55);
    leaf1.scale.set(1, 1, 0.22);
    leaf1.position.set(-0.14, 0.025, 0.04);
    leaf1.castShadow = true;
    const leaf2 = new THREE.Mesh(leafGeo, leafMat);
    leaf2.rotation.set(Math.PI / 2, 0, -0.45);
    leaf2.scale.set(1, 1, 0.22);
    leaf2.position.set(0.12, 0.025, -0.08);
    leaf2.castShadow = true;
    const berryGeo = new THREE.SphereGeometry(0.055, 12, 12);
    const berryMat = new THREE.MeshStandardMaterial({
      color: 0xa82428,
      roughness: 0.32,
      metalness: 0.08,
    });
    const b1 = new THREE.Mesh(berryGeo, berryMat);
    b1.position.set(0, 0.05, 0.02);
    const b2 = new THREE.Mesh(berryGeo, berryMat);
    b2.position.set(-0.07, 0.045, -0.05);
    const b3 = new THREE.Mesh(berryGeo, berryMat);
    b3.position.set(0.06, 0.045, -0.02);
    hollyGroup.add(leaf1, leaf2, b1, b2, b3);
    hollyGroup.position.set(-2.05, 0, -1.75);
    propsGroup.add(hollyGroup);
    scene.add(propsGroup);

    // 3D Brass & Steel Craft Scissors
    const scissorsRig = createCraftScissorsRig();
    const restScissorPos = new THREE.Vector3(2.1, 0.04, 1.15);
    const restScissorQuat = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(0, -0.45, 0)
    );
    scissorsRig.group.position.copy(restScissorPos);
    scissorsRig.group.quaternion.copy(restScissorQuat);
    scene.add(scissorsRig.group);
    scissorsRigRef.current = scissorsRig;

    // Holiday Newspaper Broadsheet Material
    const paperTex = createNewspaperTexture('holiday', maxAnisotropyRef.current);
    const paperMat = new THREE.MeshStandardMaterial({
      map: paperTex,
      roughness: 0.85,
      metalness: 0.02,
      side: THREE.DoubleSide,
    });
    paperMatRef.current = paperMat;

    const initialModel = buildCraftModel(patternId, paperMat);
    initialModel.steps.forEach((s, idx) => {
      s.highlightGroup.visible = idx === 0;
    });
    scene.add(initialModel.root);
    craftModelRef.current = initialModel;

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const pointerNdc = new THREE.Vector2();

    // Reusable temp math objects (zero GC in loop)
    const _pos = new THREE.Vector3();
    const _dir = new THREE.Vector3();
    const _targetScissorPos = new THREE.Vector3();
    const _targetScissorQuat = new THREE.Quaternion();
    const _lookMat = new THREE.Matrix4();
    const _tiltQuat = new THREE.Quaternion().setFromAxisAngle(
      new THREE.Vector3(1, 0, 0),
      0.26
    );
    const _up = new THREE.Vector3(0, 1, 0);

    let lastFrameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let prevTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync
        ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
        : null;
      gl.flush();
      const poll = () => {
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (sync && state === gl.UNSIGNALED) {
          lastFrameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          lastFrameId = window.setTimeout(cb, 80);
        }
      };
      lastFrameId = window.setTimeout(poll, 5);
    }

    function requestRender() {
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      lastFrameId = requestAnimationFrame((now) => {
        renderDirty = false;
        const delta = Math.min((now - prevTime) / 1000, 0.1);
        prevTime = now;

        let needsFollowUp = false;

        // Smooth camera preset transition
        const camGoal = cameraPresetTargetRef.current;
        if (camGoal) {
          const factor = 1 - Math.exp(-8 * delta);
          camera.position.lerp(camGoal.pos, factor);
          controls.target.lerp(camGoal.target, factor);
          if (
            camera.position.distanceTo(camGoal.pos) < 0.015 &&
            controls.target.distanceTo(camGoal.target) < 0.015
          ) {
            camera.position.copy(camGoal.pos);
            controls.target.copy(camGoal.target);
            cameraPresetTargetRef.current = null;
          } else {
            needsFollowUp = true;
          }
        }

        const model = craftModelRef.current;
        const rig = scissorsRigRef.current;
        if (model && rig) {
          let activeCuttingStep: (typeof model.steps)[number] | null = null;

          for (let i = 0; i < model.steps.length; i++) {
            const st = model.steps[i];

            // Advance scissor cut progress along dashed line
            if (st.cut && st.cutProgress < 1) {
              st.cutProgress = Math.min(1, st.cutProgress + delta * 1.45);
              needsFollowUp = true;
              if (!activeCuttingStep) {
                activeCuttingStep = st;
              }
            }

            // Scrap separates cleanly once scissors pass 65% of cut
            const targetScrap = st.cut && st.cutProgress >= 0.65 ? 1 : 0;
            if (Math.abs(st.scrapProgress - targetScrap) > 0.002) {
              st.scrapProgress = THREE.MathUtils.damp(
                st.scrapProgress,
                targetScrap,
                7.5,
                delta
              );
              needsFollowUp = true;
            } else {
              st.scrapProgress = targetScrap;
            }

            st.scrapGroup.position
              .copy(st.scrapTargetOffset)
              .multiplyScalar(st.scrapProgress);
            st.scrapGroup.rotation.y = st.scrapTargetRotY * st.scrapProgress;

            // Highlight hover emphasis
            if (st.highlightGroup.visible) {
              const isHov = hoveredStepRef.current === st.stepIndex;
              st.highlightMeshes.forEach((m) => {
                (m.material as THREE.MeshStandardMaterial).emissiveIntensity =
                  isHov ? 1.55 : 0.78;
              });
              st.haloMeshes.forEach((m) => {
                (m.material as THREE.MeshBasicMaterial).opacity = isHov
                  ? 0.56
                  : 0.3;
              });
            }
          }

          // Animate 3D Brass Scissors
          if (activeCuttingStep) {
            samplePolyline(
              activeCuttingStep.pathPoints,
              activeCuttingStep.cutProgress,
              _pos,
              _dir
            );
            _targetScissorPos.copy(_pos).addScaledVector(_dir, 0.22);
            _targetScissorPos.y += 0.22;

            // Point blades (-Z) along _dir
            _lookMat.lookAt(
              _targetScissorPos,
              _targetScissorPos.clone().add(_dir),
              _up
            );
            _targetScissorQuat.setFromRotationMatrix(_lookMat);
            _targetScissorQuat.multiply(_tiltQuat);

            rig.group.position.lerp(
              _targetScissorPos,
              1 - Math.exp(-16 * delta)
            );
            rig.group.quaternion.slerp(
              _targetScissorQuat,
              1 - Math.exp(-16 * delta)
            );

            // Snipping blade oscillation
            const snip =
              0.24 *
              (0.5 + 0.5 * Math.sin(activeCuttingStep.cutProgress * Math.PI * 8));
            rig.bladeTop.rotation.y = snip;
            rig.bladeBottom.rotation.y = -snip;
          } else {
            // Return scissors neatly to workbench rest position
            if (rig.group.position.distanceTo(restScissorPos) > 0.01) {
              rig.group.position.lerp(restScissorPos, 1 - Math.exp(-7 * delta));
              rig.group.quaternion.slerp(
                restScissorQuat,
                1 - Math.exp(-7 * delta)
              );
              rig.bladeTop.rotation.y = THREE.MathUtils.damp(
                rig.bladeTop.rotation.y,
                0.08,
                8,
                delta
              );
              rig.bladeBottom.rotation.y = THREE.MathUtils.damp(
                rig.bladeBottom.rotation.y,
                -0.08,
                8,
                delta
              );
              needsFollowUp = true;
            }
          }

          // Subtle display lift & tilt once all cuts finish
          const allCut =
            cutCountRef.current >= model.steps.length && !activeCuttingStep;
          const targetLiftY = allCut ? 0.14 : 0;
          const targetTiltX = allCut ? -0.16 : 0;
          if (
            Math.abs(model.root.position.y - targetLiftY) > 0.002 ||
            Math.abs(model.root.rotation.x - targetTiltX) > 0.002
          ) {
            model.root.position.y = THREE.MathUtils.damp(
              model.root.position.y,
              targetLiftY,
              6.5,
              delta
            );
            model.root.rotation.x = THREE.MathUtils.damp(
              model.root.rotation.x,
              targetTiltX,
              6.5,
              delta
            );
            needsFollowUp = true;
          }
        }

        if (controls.update()) {
          needsFollowUp = true;
        }

        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty || needsFollowUp) {
            requestRender();
          }
        };

        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    requestRenderRef.current = requestRender;

    const handleControlStart = () => {
      cameraPresetTargetRef.current = null;
    };
    controls.addEventListener('start', handleControlStart);
    controls.addEventListener('change', requestRender);

    const updatePointerNdc = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const pickActiveHighlight = (): number | null => {
      const model = craftModelRef.current;
      if (!model) return null;
      const activeStep = model.steps[cutCountRef.current];
      if (!activeStep || !activeStep.highlightGroup.visible) return null;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(activeStep.hitProxyMeshes, false);
      if (hits.length > 0) {
        return activeStep.stepIndex;
      }
      return null;
    };

    let downX = 0;
    let downY = 0;
    let lastMoveCheck = 0;

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastMoveCheck < 45) return;
      lastMoveCheck = now;

      updatePointerNdc(e.clientX, e.clientY);
      const hitStep = pickActiveHighlight();
      if (hitStep !== hoveredStepRef.current) {
        hoveredStepRef.current = hitStep;
        setHoveredStep(hitStep);
        renderer.domElement.style.cursor = hitStep !== null ? 'pointer' : 'grab';
        requestRender();
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (dist > 8) return;
      updatePointerNdc(e.clientX, e.clientY);
      const hitStep = pickActiveHighlight();
      if (hitStep !== null) {
        triggerCutRef.current(hitStep);
        hoveredStepRef.current = null;
        setHoveredStep(null);
        renderer.domElement.style.cursor = 'grab';
      }
    };

    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = entry.contentRect.width;
      const h = entry.contentRect.height;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    });
    resizeObserver.observe(container);

    requestRender();

    return () => {
      cancelAnimationFrame(lastFrameId);
      clearTimeout(lastFrameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', handleControlStart);
      controls.removeEventListener('change', requestRender);
      controls.dispose();

      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener(
        'webglcontextlost',
        handleContextLost
      );
      renderer.domElement.removeEventListener(
        'webglcontextrestored',
        handleContextRestored
      );

      craftModelRef.current?.dispose();
      scissorsRigRef.current?.dispose();
      deskGeo.dispose();
      deskMat.dispose();
      deskTex.dispose();
      cuttingMatGeo.dispose();
      cuttingMatMaterial.dispose();
      matTex.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      contactTex.dispose();
      paperMat.map?.dispose();
      paperMat.dispose();
      envTarget.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative w-full h-[560px] sm:h-[640px] lg:h-[680px] rounded-xl overflow-hidden border border-[#D4CCC0] bg-[#EAE5DA] select-none">
      {/* Isolated WebGL Mount Container */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full" />

      {webglError && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#F3EFE6] p-8 text-center">
          <p className="font-display text-2xl font-semibold text-[#181C19]">
            3D Workbench Fallback
          </p>
          <p className="mt-2 max-w-md text-sm text-[#515752]">
            WebGL hardware acceleration is unavailable in this browser session.
            Bring scissors and an old newspaper to Room 116 to try cutting these
            patterns in person.
          </p>
        </div>
      )}

      {/* Top-Left Minimal Instruction Header */}
      <div className="pointer-events-none absolute top-4 left-4 right-4 z-10 flex flex-wrap items-start justify-between gap-3">
        <div className="pointer-events-auto max-w-md rounded-lg border border-[#D5CEC0] bg-[#FAF8F3]/95 px-4 py-3 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-mono font-medium text-[#143628]">
            <span className="tabular-nums">
              {isCompleted
                ? `Completed · ${totalSteps}/${totalSteps} cuts`
                : `Cut ${cutCount + 1} of ${totalSteps}`}
            </span>
            <span aria-hidden="true">·</span>
            <span>{patternSpec.name}</span>
          </div>
          <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-[#181C19]">
            {isCompleted
              ? `Your Cut Newspaper ${patternSpec.name} is Ready`
              : activeStepMeta?.title}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[#4F5550]">
            {isCompleted
              ? 'Drag to orbit 360° around your cut newspaper craft, or switch between Pine Tree and Christmas Star below.'
              : hoveredStep !== null
                ? 'Click to snip along this dashed guide with the craft scissors.'
                : activeStepMeta?.instruction}
          </p>
        </div>

        {/* Quiet Top-Right Utility Camera & Audio Triggers */}
        <div className="pointer-events-auto flex items-center gap-1.5 rounded-lg border border-[#D5CEC0] bg-[#FAF8F3]/95 p-1 shadow-sm">
          <button
            type="button"
            onClick={() => handlePresetView('top')}
            className="px-2.5 py-1.5 text-xs font-medium text-[#373D38] rounded hover:bg-[#ECE6D9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Top View
          </button>
          <button
            type="button"
            onClick={() => handlePresetView('craft')}
            className="px-2.5 py-1.5 text-xs font-medium text-[#373D38] rounded hover:bg-[#ECE6D9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Desk View
          </button>
          <button
            type="button"
            onClick={() => handlePresetView('angle')}
            className="px-2.5 py-1.5 text-xs font-medium text-[#373D38] rounded hover:bg-[#ECE6D9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            3D Angle
          </button>
          <button
            type="button"
            onClick={() => setSoundEnabled((v) => !v)}
            aria-label={soundEnabled ? 'Mute scissor sound' : 'Enable scissor sound'}
            className="p-1.5 text-[#373D38] rounded hover:bg-[#ECE6D9] transition-colors cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Collapsible Unified Bottom Control Dock */}
      <div
        className={`absolute left-1/2 bottom-4 z-10 -translate-x-1/2 w-[min(780px,calc(100%-24px))] transition-transform duration-200 ease-out ${
          dockCollapsed ? 'translate-y-[calc(100%-34px)]' : 'translate-y-0'
        }`}
      >
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setDockCollapsed((v) => !v)}
            className="flex items-center gap-1.5 rounded-t-lg border border-b-0 border-[#D5CEC0] bg-[#FAF8F3] px-3.5 py-1 text-xs font-medium text-[#343A35] hover:bg-[#F0ECE2] transition-colors cursor-pointer whitespace-nowrap"
          >
            {dockCollapsed ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                <span>Show Workbench Controls</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                <span>Hide Controls</span>
              </>
            )}
          </button>
        </div>

        <div className="rounded-xl border border-[#D5CEC0] bg-[#FAF8F3] px-4 py-3 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Craft Pattern Selector (Just Pine Tree & Christmas Star) */}
            <div
              role="tablist"
              aria-label="Choose paper craft"
              className="flex items-center gap-1 rounded-lg bg-[#EAE4D6] p-1"
            >
              {(Object.keys(CRAFT_PATTERNS) as CraftPatternId[]).map((id) => {
                const active = patternId === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPatternId(id)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#143628] text-[#FAF8F3]'
                        : 'text-[#3B423C] hover:text-[#181C19]'
                    }`}
                  >
                    {CRAFT_PATTERNS[id].name}
                  </button>
                );
              })}
            </div>

            {/* Scissor Cut & Reset Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleUndo}
                disabled={cutCount === 0}
                className="flex items-center gap-1.5 rounded-lg border border-[#D5CEC0] bg-white px-3 py-1.5 text-xs font-medium text-[#373D38] hover:bg-[#F0ECE2] disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Undo2 className="w-3.5 h-3.5" />
                <span>Undo Cut</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                disabled={cutCount === 0}
                className="flex items-center gap-1.5 rounded-lg border border-[#D5CEC0] bg-white px-3 py-1.5 text-xs font-medium text-[#373D38] hover:bg-[#F0ECE2] disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>

              {!isCompleted ? (
                <button
                  type="button"
                  onClick={() => triggerCutStep(cutCount)}
                  className="flex items-center gap-1.5 rounded-lg bg-[#9E2A2B] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#842122] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Scissors className="w-3.5 h-3.5" />
                  <span>Cut Highlighted Line</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleReset}
                  className="flex items-center gap-1.5 rounded-lg bg-[#143628] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#0F291E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Cut Again</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
