import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { createSantaSleighRig } from './three/santaSleighRig';

interface SnowParticle {
  x: number;
  y: number;
  z: number;
  speedY: number;
  swayAmp: number;
  swayFreq: number;
  swayPhase: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  rotSpeedX: number;
  rotSpeedY: number;
  scale: number;
}

interface SparkleParticle {
  x: number;
  y: number;
  z: number;
  vy: number;
  vx: number;
  age: number;
  life: number;
  scale: number;
}

function createSnowflakeCrystalGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  const points = 12;
  for (let i = 0; i < points; i++) {
    const r = i % 2 === 0 ? 0.095 : 0.038;
    const angle = (i * Math.PI) / 6;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) shape.moveTo(px, py);
    else shape.lineTo(px, py);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.016,
    bevelEnabled: true,
    bevelThickness: 0.005,
    bevelSize: 0.005,
    bevelSegments: 1,
  });
  geo.center();
  return geo;
}

export default function FestiveSkyOverlay() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches;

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
        alpha: true,
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
    );
    renderer.setSize(width, height);
    renderer.domElement.style.pointerEvents = 'none';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    camera.position.set(0, 0, 14);

    // Warm golden key + cool winter hemisphere fill
    const hemiLight = new THREE.HemisphereLight('#E6F0FA', '#8C6E4E', 1.1);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFF2DA', 1.7);
    keyLight.position.set(5, 8, 9);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#C7E0F8', 0.8);
    rimLight.position.set(-6, 4, -4);
    scene.add(rimLight);

    // 1. 3D Santa Claus, Sleigh & Reindeer Team
    const santaRig = createSantaSleighRig();
    scene.add(santaRig.root);

    // 2. 3D Snowfall InstancedMesh
    const snowCount = 200;
    const snowGeo = createSnowflakeCrystalGeometry();
    const snowMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xb7d2eb,
      emissiveIntensity: 0.42,
      roughness: 0.25,
      metalness: 0.12,
      transparent: true,
      opacity: 0.88,
    });
    const snowInstanced = new THREE.InstancedMesh(snowGeo, snowMat, snowCount);
    snowInstanced.frustumCulled = false;

    const snowPalette = [
      new THREE.Color('#FFFFFF'),
      new THREE.Color('#DCEBF7'),
      new THREE.Color('#C3DAEE'),
      new THREE.Color('#EFF6FC'),
    ];
    const halfH = Math.tan(THREE.MathUtils.degToRad(21)) * 14;
    let halfW = halfH * (width / height);

    const snowData: SnowParticle[] = [];
    for (let i = 0; i < snowCount; i++) {
      snowData.push({
        x: THREE.MathUtils.randFloat(-halfW * 1.45, halfW * 1.45),
        y: THREE.MathUtils.randFloat(-halfH * 1.25, halfH * 1.25),
        z: THREE.MathUtils.randFloat(-8, 4.5),
        speedY: THREE.MathUtils.randFloat(0.65, 1.55),
        swayAmp: THREE.MathUtils.randFloat(0.25, 0.75),
        swayFreq: THREE.MathUtils.randFloat(0.7, 1.6),
        swayPhase: THREE.MathUtils.randFloat(0, Math.PI * 2),
        rotX: THREE.MathUtils.randFloat(0, Math.PI * 2),
        rotY: THREE.MathUtils.randFloat(0, Math.PI * 2),
        rotZ: THREE.MathUtils.randFloat(0, Math.PI * 2),
        rotSpeedX: THREE.MathUtils.randFloat(-1.4, 1.4),
        rotSpeedY: THREE.MathUtils.randFloat(-1.6, 1.6),
        scale: THREE.MathUtils.randFloat(0.6, 1.35),
      });
      snowInstanced.setColorAt(i, snowPalette[i % snowPalette.length]);
    }
    if (snowInstanced.instanceColor) {
      snowInstanced.instanceColor.needsUpdate = true;
    }
    scene.add(snowInstanced);

    // 3. Golden Magic Dust Sparkles Trailing the Sleigh
    const sparkleCount = 48;
    const sparkleGeo = new THREE.OctahedronGeometry(0.065, 0);
    const sparkleMat = new THREE.MeshStandardMaterial({
      color: 0xf7d066,
      emissive: 0xeba834,
      emissiveIntensity: 1.35,
      roughness: 0.2,
      metalness: 0.5,
      transparent: true,
      opacity: 0.9,
    });
    const sparkleInstanced = new THREE.InstancedMesh(
      sparkleGeo,
      sparkleMat,
      sparkleCount
    );
    sparkleInstanced.frustumCulled = false;
    const sparkleData: SparkleParticle[] = Array.from(
      { length: sparkleCount },
      () => ({
        x: 0,
        y: -50,
        z: 0,
        vy: 0,
        vx: 0,
        age: 1,
        life: 1,
        scale: 0,
      })
    );
    scene.add(sparkleInstanced);

    // Pre-allocated math helpers (zero GC in animation loop)
    const _dummy = new THREE.Object3D();
    const _sleighPos = new THREE.Vector3();
    const _nextSleighPos = new THREE.Vector3();
    const _tangent = new THREE.Vector3();
    const _runnerWorld = new THREE.Vector3();

    let rafId = 0;
    let timerId = 0;
    let disposed = false;
    let prevTime = performance.now();
    let elapsed = 0;
    let sparkleCursor = 0;
    let sparkleEmitAccum = 0;

    function computeSleighOrbit(timeSec: number, outPos: THREE.Vector3) {
      // Sweep horizontally across the upper sky in a gentle 3D oval
      const loopDuration = 16.5;
      // Start on the foreground left-to-right pass so Santa is immediately visible
      const theta =
        Math.PI * 1.24 + (timeSec / loopDuration) * Math.PI * 2;
      const radiusX = Math.max(halfW + 3.8, 10.5);
      const radiusZ = 3.8;
      const x = Math.cos(theta) * radiusX;
      const z = -Math.sin(theta) * radiusZ - 0.6;
      const y =
        halfH * 0.54 +
        Math.sin(theta * 2) * 0.52 +
        Math.cos(timeSec * 1.3) * 0.16;
      outPos.set(x, y, z);
    }

    function updateScene(delta: number) {
      elapsed += delta;

      // Update 3D Snowflakes
      for (let i = 0; i < snowCount; i++) {
        const p = snowData[i];
        p.y -= p.speedY * delta;
        const swayX = Math.sin(elapsed * p.swayFreq + p.swayPhase) * p.swayAmp;
        p.rotX += p.rotSpeedX * delta;
        p.rotY += p.rotSpeedY * delta;

        if (p.y < -halfH * 1.3) {
          p.y = halfH * 1.3;
          p.x = THREE.MathUtils.randFloat(-halfW * 1.45, halfW * 1.45);
        }

        _dummy.position.set(p.x + swayX, p.y, p.z);
        _dummy.rotation.set(p.rotX, p.rotY, p.rotZ);
        _dummy.scale.setScalar(p.scale);
        _dummy.updateMatrix();
        snowInstanced.setMatrixAt(i, _dummy.matrix);
      }
      snowInstanced.instanceMatrix.needsUpdate = true;

      // Update Santa's Sleigh & Reindeer Flight Path
      computeSleighOrbit(elapsed, _sleighPos);
      computeSleighOrbit(elapsed + 0.08, _nextSleighPos);
      _tangent.subVectors(_nextSleighPos, _sleighPos).normalize();

      santaRig.root.position.copy(_sleighPos);
      const yaw = Math.atan2(-_tangent.z, _tangent.x);
      const horizLen = Math.hypot(_tangent.x, _tangent.z);
      const pitch = Math.atan2(_tangent.y, horizLen);
      const bank = -_tangent.z * 0.28;
      santaRig.root.rotation.set(bank, yaw, pitch);
      santaRig.animate(elapsed);

      // Emit golden magic dust behind the sleigh
      sparkleEmitAccum += delta;
      if (sparkleEmitAccum >= 0.032) {
        sparkleEmitAccum = 0;
        const sp = sparkleData[sparkleCursor];
        sparkleCursor = (sparkleCursor + 1) % sparkleCount;
        _runnerWorld.copy(_sleighPos).addScaledVector(_tangent, -1.65);
        sp.x = _runnerWorld.x + THREE.MathUtils.randFloat(-0.22, 0.22);
        sp.y = _runnerWorld.y + THREE.MathUtils.randFloat(-0.14, 0.2);
        sp.z = _runnerWorld.z + THREE.MathUtils.randFloat(-0.25, 0.25);
        sp.vx = -_tangent.x * 0.45 + THREE.MathUtils.randFloat(-0.18, 0.18);
        sp.vy = THREE.MathUtils.randFloat(-0.35, -0.05);
        sp.age = 0;
        sp.life = THREE.MathUtils.randFloat(0.9, 1.5);
        sp.scale = THREE.MathUtils.randFloat(0.65, 1.25);
      }

      for (let i = 0; i < sparkleCount; i++) {
        const sp = sparkleData[i];
        sp.age += delta;
        const progress = sp.age / sp.life;
        if (progress >= 1) {
          _dummy.position.set(0, -50, 0);
          _dummy.scale.setScalar(0);
        } else {
          sp.x += sp.vx * delta;
          sp.y += sp.vy * delta;
          const fade = Math.sin(progress * Math.PI) * sp.scale;
          _dummy.position.set(sp.x, sp.y, sp.z);
          _dummy.rotation.set(elapsed * 2 + i, elapsed * 1.5, i);
          _dummy.scale.setScalar(Math.max(0.001, fade));
        }
        _dummy.updateMatrix();
        sparkleInstanced.setMatrixAt(i, _dummy.matrix);
      }
      sparkleInstanced.instanceMatrix.needsUpdate = true;
    }

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync
        ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
        : null;
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (sync && state === gl.UNSIGNALED) {
          timerId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          timerId = window.setTimeout(cb, 80);
        }
      };
      timerId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const delta = reducedMotion ? 0 : Math.min((now - prevTime) / 1000, 0.08);
      prevTime = now;

      updateScene(delta);
      renderer.render(scene, camera);

      if (reducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    }

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      halfW = halfH * camera.aspect;
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(rafId);
      clearTimeout(timerId);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      clearTimeout(timerId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener(
        'webglcontextlost',
        handleContextLost
      );

      santaRig.dispose();
      snowGeo.dispose();
      snowMat.dispose();
      sparkleGeo.dispose();
      sparkleMat.dispose();
      envTarget.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
    />
  );
}
