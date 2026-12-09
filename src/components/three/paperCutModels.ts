import * as THREE from 'three';

export type CraftPatternId = 'tree' | 'star';

export interface CutStepMeta {
  stepNumber: number;
  title: string;
  instruction: string;
}

export interface CraftPatternSpec {
  id: CraftPatternId;
  name: string;
  subtitle: string;
  steps: CutStepMeta[];
}

export const CRAFT_PATTERNS: Record<CraftPatternId, CraftPatternSpec> = {
  tree: {
    id: 'tree',
    name: 'Pine Tree',
    subtitle: '6 cuts · Newspaper Christmas tree',
    steps: [
      {
        stepNumber: 1,
        title: 'Cut Top-Left Peak',
        instruction:
          'Click the glowing dashed cut line to snip inward and up to the top peak.',
      },
      {
        stepNumber: 2,
        title: 'Cut Top-Right Peak',
        instruction:
          'Click the right dashed guide to mirror the top peak of your Christmas tree.',
      },
      {
        stepNumber: 3,
        title: 'Cut Left Pine Tier',
        instruction:
          'Click the mid-left dashed path to carve the entire stepped evergreen branch.',
      },
      {
        stepNumber: 4,
        title: 'Cut Right Pine Tier',
        instruction:
          'Click the mid-right dashed path to mirror the wide pine branch.',
      },
      {
        stepNumber: 5,
        title: 'Cut Left Trunk & Branch Base',
        instruction:
          'Click the lower-left L-shaped guide to cut along the trunk and under the branch.',
      },
      {
        stepNumber: 6,
        title: 'Cut Right Trunk & Branch Base',
        instruction:
          'Click the final L-shaped guide to free your newspaper Christmas tree.',
      },
    ],
  },
  star: {
    id: 'star',
    name: 'Christmas Star',
    subtitle: '4 cuts · Newspaper Bethlehem star',
    steps: [
      {
        stepNumber: 1,
        title: 'Cut Top-Left V-Notch',
        instruction:
          'Click the glowing V-shaped dashed line to snip the top-left star valley.',
      },
      {
        stepNumber: 2,
        title: 'Cut Top-Right V-Notch',
        instruction:
          'Click the top-right dashed V-line to carve the second star point.',
      },
      {
        stepNumber: 3,
        title: 'Cut Bottom-Right V-Notch',
        instruction:
          'Click the lower-right dashed V-line to sharpen the third festive star arm.',
      },
      {
        stepNumber: 4,
        title: 'Cut Bottom-Left V-Notch',
        instruction:
          'Click the final dashed V-line to free your newspaper Christmas star.',
      },
    ],
  },
};

export interface CutStepRuntime {
  stepIndex: number;
  pathPoints: THREE.Vector3[];
  scrapGroup: THREE.Group;
  scrapTargetOffset: THREE.Vector3;
  scrapTargetRotY: number;
  scrapProgress: number;
  cutProgress: number;
  highlightGroup: THREE.Group;
  highlightMeshes: THREE.Mesh[];
  haloMeshes: THREE.Mesh[];
  hitProxyMeshes: THREE.Mesh[];
  cut: boolean;
}

export interface BuiltCraftModel {
  root: THREE.Group;
  steps: CutStepRuntime[];
  dispose: () => void;
}

type Pt2 = [number, number];

interface UVBounds {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

function buildPolygonGeometry(
  polygon: Pt2[],
  yOffset: number,
  uvBounds: UVBounds
): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const normals: number[] = [];
  const indices: number[] = [];

  const spanX = uvBounds.maxX - uvBounds.minX;
  const spanZ = uvBounds.maxZ - uvBounds.minZ;

  for (let i = 0; i < polygon.length; i++) {
    const [wx, wz] = polygon[i];
    positions.push(wx, yOffset, wz);
    normals.push(0, 1, 0);
    const u = (wx - uvBounds.minX) / spanX;
    const v = 1 - (wz - uvBounds.minZ) / spanZ;
    uvs.push(u, v);
  }

  for (let i = 1; i < polygon.length - 1; i++) {
    indices.push(0, i, i + 1);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

function addPaperMesh(
  parent: THREE.Object3D,
  polygon: Pt2[],
  yLocal: number,
  uvBounds: UVBounds,
  material: THREE.Material,
  disposables: Array<{ dispose: () => void }>
) {
  const geo = buildPolygonGeometry(polygon, yLocal, uvBounds);
  const mesh = new THREE.Mesh(geo, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  disposables.push(geo);
  return mesh;
}

function addDashedCutSegment(
  highlightGroup: THREE.Group,
  p1Local: THREE.Vector3,
  p2Local: THREE.Vector3,
  stepIndex: number,
  highlightMeshes: THREE.Mesh[],
  haloMeshes: THREE.Mesh[],
  hitProxyMeshes: THREE.Mesh[],
  disposables: Array<{ dispose: () => void }>
) {
  const dir = new THREE.Vector3().subVectors(p2Local, p1Local);
  const len = dir.length();
  const unit = dir.clone().normalize();
  const mid = new THREE.Vector3().addVectors(p1Local, p2Local).multiplyScalar(0.5);
  const quat = new THREE.Quaternion().setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    unit
  );

  // Dashed scissor-cut segments along the path
  const dashLen = 0.13;
  const gapLen = 0.08;
  const stride = dashLen + gapLen;
  const count = Math.max(2, Math.floor(len / stride));
  const actualStride = len / count;

  const dashGeo = new THREE.CylinderGeometry(0.02, 0.02, actualStride * 0.62, 10);
  const dashMat = new THREE.MeshStandardMaterial({
    color: 0xb8292b,
    emissive: 0xc93838,
    emissiveIntensity: 0.78,
    roughness: 0.25,
  });

  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const pos = new THREE.Vector3().lerpVectors(p1Local, p2Local, t);
    const dash = new THREE.Mesh(dashGeo, dashMat);
    dash.position.copy(pos);
    dash.position.y += 0.026;
    dash.quaternion.copy(quat);
    highlightGroup.add(dash);
    highlightMeshes.push(dash);
  }

  // Soft warm gold halo guide ribbon underneath dashes
  const haloGeo = new THREE.CylinderGeometry(0.056, 0.056, len + 0.04, 10);
  const haloMat = new THREE.MeshBasicMaterial({
    color: 0xd99b26,
    transparent: true,
    opacity: 0.3,
    depthWrite: false,
  });
  const haloMesh = new THREE.Mesh(haloGeo, haloMat);
  haloMesh.position.copy(mid);
  haloMesh.position.y += 0.02;
  haloMesh.quaternion.copy(quat);

  // Endpoint pin spheres
  const capGeo = new THREE.SphereGeometry(0.044, 12, 12);
  const cap1 = new THREE.Mesh(capGeo, dashMat);
  cap1.position.copy(p1Local);
  cap1.position.y += 0.028;
  const cap2 = new THREE.Mesh(capGeo, dashMat);
  cap2.position.copy(p2Local);
  cap2.position.y += 0.028;

  // Generous invisible raycast collider on Layer 1
  const hitGeo = new THREE.CylinderGeometry(0.24, 0.24, len + 0.3, 10);
  const hitMat = new THREE.MeshBasicMaterial({ visible: false });
  const hitMesh = new THREE.Mesh(hitGeo, hitMat);
  hitMesh.position.copy(mid);
  hitMesh.position.y += 0.028;
  hitMesh.quaternion.copy(quat);
  hitMesh.layers.set(1);
  hitMesh.userData.stepIndex = stepIndex;

  highlightGroup.add(haloMesh, cap1, cap2, hitMesh);
  haloMeshes.push(haloMesh);
  hitProxyMeshes.push(hitMesh);

  disposables.push(dashGeo, dashMat, haloGeo, haloMat, capGeo, hitGeo, hitMat);
}

export interface CraftScissorsRig {
  group: THREE.Group;
  bladeTop: THREE.Group;
  bladeBottom: THREE.Group;
  dispose: () => void;
}

export function createCraftScissorsRig(): CraftScissorsRig {
  const group = new THREE.Group();
  const disposables: Array<{ dispose: () => void }> = [];

  const steelMat = new THREE.MeshStandardMaterial({
    color: 0xd6dbe0,
    roughness: 0.22,
    metalness: 0.88,
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xc99632,
    roughness: 0.28,
    metalness: 0.82,
  });
  disposables.push(steelMat, brassMat);

  const makeBladeHalf = (mirrorSign: 1 | -1) => {
    const half = new THREE.Group();

    // Steel blade extending toward -Z (cutting tip forward)
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, -0.15);
    bladeShape.lineTo(0.065 * mirrorSign, 0.02);
    bladeShape.lineTo(0.012 * mirrorSign, 0.92);
    bladeShape.lineTo(0, 0.96);
    bladeShape.closePath();

    const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
      depth: 0.018,
      bevelEnabled: true,
      bevelThickness: 0.004,
      bevelSize: 0.004,
      bevelSegments: 1,
    });
    const bladeMesh = new THREE.Mesh(bladeGeo, steelMat);
    bladeMesh.rotation.x = -Math.PI / 2;
    bladeMesh.position.y = mirrorSign > 0 ? 0.008 : -0.012;
    bladeMesh.castShadow = true;

    // Brass handle stem extending toward +Z
    const stemGeo = new THREE.BoxGeometry(0.045, 0.022, 0.62);
    const stemMesh = new THREE.Mesh(stemGeo, brassMat);
    stemMesh.position.set(0.055 * mirrorSign, mirrorSign > 0 ? 0.01 : -0.01, 0.35);
    stemMesh.rotation.y = -0.16 * mirrorSign;
    stemMesh.castShadow = true;

    // Brass finger loop
    const loopGeo = new THREE.TorusGeometry(0.145, 0.024, 12, 24);
    const loopMesh = new THREE.Mesh(loopGeo, brassMat);
    loopMesh.rotation.x = Math.PI / 2;
    loopMesh.position.set(0.19 * mirrorSign, mirrorSign > 0 ? 0.01 : -0.01, 0.74);
    loopMesh.castShadow = true;

    half.add(bladeMesh, stemMesh, loopMesh);
    disposables.push(bladeGeo, stemGeo, loopGeo);
    return half;
  };

  const bladeTop = makeBladeHalf(1);
  const bladeBottom = makeBladeHalf(-1);

  // Brass central pivot rivet
  const pinGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.048, 16);
  const pinMesh = new THREE.Mesh(pinGeo, brassMat);
  pinMesh.position.y = 0.005;
  disposables.push(pinGeo);

  group.add(bladeTop, bladeBottom, pinMesh);

  return {
    group,
    bladeTop,
    bladeBottom,
    dispose: () => disposables.forEach((d) => d.dispose()),
  };
}

export function buildCraftModel(
  patternId: CraftPatternId,
  paperMaterial: THREE.MeshStandardMaterial
): BuiltCraftModel {
  const root = new THREE.Group();
  const disposables: Array<{ dispose: () => void }> = [];
  const steps: CutStepRuntime[] = [];

  if (patternId === 'tree') {
    const W = 1.65;
    const H = 1.8;
    const uvBounds: UVBounds = { minX: -W, maxX: W, minZ: -H, maxZ: H };

    // Static 3-Tiered Newspaper Pine Tree Centerpiece
    addPaperMesh(
      root,
      [
        [0, -H],
        [0.82, -0.58],
        [-0.82, -0.58],
      ],
      0.02,
      uvBounds,
      paperMaterial,
      disposables
    );
    addPaperMesh(
      root,
      [
        [-0.46, -0.58],
        [0.46, -0.58],
        [1.24, 0.68],
        [-1.24, 0.68],
      ],
      0.02,
      uvBounds,
      paperMaterial,
      disposables
    );
    addPaperMesh(
      root,
      [
        [-0.28, 0.68],
        [0.28, 0.68],
        [0.28, H],
        [-0.28, H],
      ],
      0.02,
      uvBounds,
      paperMaterial,
      disposables
    );

    const makeCutStep = (
      stepIndex: number,
      pathPts: Pt2[],
      scrapPolys: Pt2[][],
      targetOffset: THREE.Vector3,
      targetRotY: number
    ) => {
      const scrapGroup = new THREE.Group();
      scrapPolys.forEach((poly) => {
        addPaperMesh(scrapGroup, poly, 0.02, uvBounds, paperMaterial, disposables);
      });
      root.add(scrapGroup);

      const highlightGroup = new THREE.Group();
      const highlightMeshes: THREE.Mesh[] = [];
      const haloMeshes: THREE.Mesh[] = [];
      const hitProxyMeshes: THREE.Mesh[] = [];

      const pathVectors = pathPts.map((pt) => new THREE.Vector3(pt[0], 0.024, pt[1]));
      for (let i = 0; i < pathVectors.length - 1; i++) {
        addDashedCutSegment(
          highlightGroup,
          pathVectors[i],
          pathVectors[i + 1],
          stepIndex,
          highlightMeshes,
          haloMeshes,
          hitProxyMeshes,
          disposables
        );
      }
      root.add(highlightGroup);

      steps.push({
        stepIndex,
        pathPoints: pathVectors,
        scrapGroup,
        scrapTargetOffset: targetOffset,
        scrapTargetRotY: targetRotY,
        scrapProgress: 0,
        cutProgress: 0,
        highlightGroup,
        highlightMeshes,
        haloMeshes,
        hitProxyMeshes,
        cut: false,
      });
    };

    // 1. Top-Left Peak Cut (horizontal notch from edge + top-left slope)
    makeCutStep(
      0,
      [
        [-W, -0.58],
        [-0.82, -0.58],
        [0, -H],
      ],
      [
        [
          [0, -H],
          [-0.82, -0.58],
          [-W, -0.58],
          [-W, -H],
        ],
      ],
      new THREE.Vector3(-1.35, -0.02, -0.55),
      -0.28
    );

    // 2. Top-Right Peak Cut (horizontal notch from edge + top-right slope)
    makeCutStep(
      1,
      [
        [W, -0.58],
        [0.82, -0.58],
        [0, -H],
      ],
      [
        [
          [0, -H],
          [W, -H],
          [W, -0.58],
          [0.82, -0.58],
        ],
      ],
      new THREE.Vector3(1.35, -0.02, -0.55),
      0.26
    );

    // 3. Mid-Left Pine Tier Cut (outer edge -> branch tip -> diagonal -> inner top notch)
    makeCutStep(
      2,
      [
        [-W, 0.68],
        [-1.24, 0.68],
        [-0.46, -0.58],
        [-0.82, -0.58],
      ],
      [
        [
          [-0.46, -0.58],
          [-1.24, 0.68],
          [-W, 0.68],
          [-W, -0.58],
        ],
      ],
      new THREE.Vector3(-1.45, -0.015, 0.12),
      -0.22
    );

    // 4. Mid-Right Pine Tier Cut (outer edge -> branch tip -> diagonal -> inner top notch)
    makeCutStep(
      3,
      [
        [W, 0.68],
        [1.24, 0.68],
        [0.46, -0.58],
        [0.82, -0.58],
      ],
      [
        [
          [0.46, -0.58],
          [W, -0.58],
          [W, 0.68],
          [1.24, 0.68],
        ],
      ],
      new THREE.Vector3(1.45, -0.015, 0.12),
      0.22
    );

    // 5. Left Trunk & Branch Base Cut (bottom edge -> trunk -> under-branch notch)
    makeCutStep(
      4,
      [
        [-0.28, H],
        [-0.28, 0.68],
        [-1.24, 0.68],
      ],
      [
        [
          [-0.28, 0.68],
          [-0.28, H],
          [-W, H],
          [-W, 0.68],
        ],
      ],
      new THREE.Vector3(-1.35, -0.01, 0.72),
      -0.18
    );

    // 6. Right Trunk & Branch Base Cut (bottom edge -> trunk -> under-branch notch)
    makeCutStep(
      5,
      [
        [0.28, H],
        [0.28, 0.68],
        [1.24, 0.68],
      ],
      [
        [
          [0.28, 0.68],
          [W, 0.68],
          [W, H],
          [0.28, H],
        ],
      ],
      new THREE.Vector3(1.35, -0.01, 0.72),
      0.18
    );
  } else {
    // 4-Point Christmas Star cut cleanly from Diamond Square (S = 1.75)
    const S = 1.75;
    const V = 0.48;
    const uvBounds: UVBounds = { minX: -S, maxX: S, minZ: -S, maxZ: S };

    // Static Star Core
    addPaperMesh(
      root,
      [
        [-V, -V],
        [V, -V],
        [V, V],
        [-V, V],
      ],
      0.02,
      uvBounds,
      paperMaterial,
      disposables
    );
    addPaperMesh(root, [[0, -S], [V, -V], [-V, -V]], 0.02, uvBounds, paperMaterial, disposables);
    addPaperMesh(root, [[S, 0], [V, V], [V, -V]], 0.02, uvBounds, paperMaterial, disposables);
    addPaperMesh(root, [[0, S], [-V, V], [V, V]], 0.02, uvBounds, paperMaterial, disposables);
    addPaperMesh(root, [[-S, 0], [-V, -V], [-V, V]], 0.02, uvBounds, paperMaterial, disposables);

    const quadrants: Array<{
      tipA: Pt2;
      tipB: Pt2;
      valley: Pt2;
      mid: Pt2;
      offset: THREE.Vector3;
      rotY: number;
    }> = [
      {
        tipA: [0, -S],
        tipB: [-S, 0],
        valley: [-V, -V],
        mid: [-S * 0.5, -S * 0.5],
        offset: new THREE.Vector3(-1.35, -0.02, -1.25),
        rotY: -0.32,
      },
      {
        tipA: [S, 0],
        tipB: [0, -S],
        valley: [V, -V],
        mid: [S * 0.5, -S * 0.5],
        offset: new THREE.Vector3(1.35, -0.02, -1.25),
        rotY: 0.32,
      },
      {
        tipA: [0, S],
        tipB: [S, 0],
        valley: [V, V],
        mid: [S * 0.5, S * 0.5],
        offset: new THREE.Vector3(1.35, -0.02, 1.25),
        rotY: -0.28,
      },
      {
        tipA: [-S, 0],
        tipB: [0, S],
        valley: [-V, V],
        mid: [-S * 0.5, S * 0.5],
        offset: new THREE.Vector3(-1.35, -0.02, 1.25),
        rotY: 0.28,
      },
    ];

    quadrants.forEach((q, idx) => {
      const scrapGroup = new THREE.Group();
      addPaperMesh(
        scrapGroup,
        [q.tipA, q.mid, q.valley],
        0.02,
        uvBounds,
        paperMaterial,
        disposables
      );
      addPaperMesh(
        scrapGroup,
        [q.tipB, q.valley, q.mid],
        0.02,
        uvBounds,
        paperMaterial,
        disposables
      );
      root.add(scrapGroup);

      const highlightGroup = new THREE.Group();
      const highlightMeshes: THREE.Mesh[] = [];
      const haloMeshes: THREE.Mesh[] = [];
      const hitProxyMeshes: THREE.Mesh[] = [];

      const vTipA = new THREE.Vector3(q.tipA[0], 0.024, q.tipA[1]);
      const vValley = new THREE.Vector3(q.valley[0], 0.024, q.valley[1]);
      const vTipB = new THREE.Vector3(q.tipB[0], 0.024, q.tipB[1]);

      addDashedCutSegment(
        highlightGroup,
        vTipA,
        vValley,
        idx,
        highlightMeshes,
        haloMeshes,
        hitProxyMeshes,
        disposables
      );
      addDashedCutSegment(
        highlightGroup,
        vValley,
        vTipB,
        idx,
        highlightMeshes,
        haloMeshes,
        hitProxyMeshes,
        disposables
      );
      root.add(highlightGroup);

      steps.push({
        stepIndex: idx,
        pathPoints: [vTipA, vValley, vTipB],
        scrapGroup,
        scrapTargetOffset: q.offset,
        scrapTargetRotY: q.rotY,
        scrapProgress: 0,
        cutProgress: 0,
        highlightGroup,
        highlightMeshes,
        haloMeshes,
        hitProxyMeshes,
        cut: false,
      });
    });
  }

  return {
    root,
    steps,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
