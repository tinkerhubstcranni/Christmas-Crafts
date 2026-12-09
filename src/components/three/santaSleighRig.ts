import * as THREE from 'three';

export interface ReindeerRig {
  group: THREE.Group;
  legFL: THREE.Group;
  legFR: THREE.Group;
  legBL: THREE.Group;
  legBR: THREE.Group;
  headGroup: THREE.Group;
  phaseOffset: number;
}

export interface SantaSleighRig {
  root: THREE.Group;
  sleighGroup: THREE.Group;
  reindeers: ReindeerRig[];
  animate: (elapsed: number) => void;
  dispose: () => void;
}

export function createSantaSleighRig(): SantaSleighRig {
  const root = new THREE.Group();
  const disposables: Array<{ dispose: () => void }> = [];

  // Shared PBR Materials with rich roughness/metalness contrast
  const crimsonLacquerMat = new THREE.MeshStandardMaterial({
    color: 0xa82024,
    roughness: 0.28,
    metalness: 0.14,
  });
  const santaSuitMat = new THREE.MeshStandardMaterial({
    color: 0xb82428,
    roughness: 0.78,
    metalness: 0.02,
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xd9a538,
    roughness: 0.22,
    metalness: 0.86,
  });
  const velvetMat = new THREE.MeshStandardMaterial({
    color: 0x163d2c,
    roughness: 0.88,
    metalness: 0.02,
  });
  const whiteFurMat = new THREE.MeshStandardMaterial({
    color: 0xfaf7f0,
    roughness: 0.92,
    metalness: 0.0,
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xf3cbb0,
    roughness: 0.68,
    metalness: 0.0,
  });
  const darkLeatherMat = new THREE.MeshStandardMaterial({
    color: 0x261d1a,
    roughness: 0.55,
    metalness: 0.1,
  });
  const sackMat = new THREE.MeshStandardMaterial({
    color: 0xb08452,
    roughness: 0.9,
    metalness: 0.0,
  });
  const deerCoatMat = new THREE.MeshStandardMaterial({
    color: 0x855537,
    roughness: 0.76,
    metalness: 0.02,
  });
  const deerBellyMat = new THREE.MeshStandardMaterial({
    color: 0xba8f6a,
    roughness: 0.82,
    metalness: 0.0,
  });
  const antlerMat = new THREE.MeshStandardMaterial({
    color: 0xe6d7be,
    roughness: 0.62,
    metalness: 0.04,
  });
  const rudolphNoseMat = new THREE.MeshStandardMaterial({
    color: 0xff2b2b,
    emissive: 0xff2222,
    emissiveIntensity: 1.9,
    roughness: 0.18,
    metalness: 0.1,
  });
  const giftGreenMat = new THREE.MeshStandardMaterial({
    color: 0x1f5c41,
    roughness: 0.45,
  });
  const giftBlueMat = new THREE.MeshStandardMaterial({
    color: 0x2f5f8a,
    roughness: 0.45,
  });

  disposables.push(
    crimsonLacquerMat,
    santaSuitMat,
    brassMat,
    velvetMat,
    whiteFurMat,
    skinMat,
    darkLeatherMat,
    sackMat,
    deerCoatMat,
    deerBellyMat,
    antlerMat,
    rudolphNoseMat,
    giftGreenMat,
    giftBlueMat
  );

  // =========================================================================
  // 1. SANTA'S SLEIGH (facing +X)
  // =========================================================================
  const sleighGroup = new THREE.Group();
  sleighGroup.position.set(-1.55, 0, 0);

  // Sculpted side hull profile extruded along Z
  const hullShape = new THREE.Shape();
  hullShape.moveTo(-0.78, 0.22);
  hullShape.lineTo(0.62, 0.22);
  hullShape.quadraticCurveTo(0.84, 0.32, 0.74, 0.62);
  hullShape.quadraticCurveTo(0.55, 0.68, 0.35, 0.56);
  hullShape.lineTo(-0.35, 0.56);
  hullShape.quadraticCurveTo(-0.68, 0.76, -0.82, 0.92);
  hullShape.quadraticCurveTo(-0.96, 0.72, -0.78, 0.22);

  const sidePanelGeo = new THREE.ExtrudeGeometry(hullShape, {
    depth: 0.08,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 2,
  });
  disposables.push(sidePanelGeo);

  const leftSide = new THREE.Mesh(sidePanelGeo, crimsonLacquerMat);
  leftSide.position.z = -0.44;
  const rightSide = new THREE.Mesh(sidePanelGeo, crimsonLacquerMat);
  rightSide.position.z = 0.36;
  sleighGroup.add(leftSide, rightSide);

  // Sleigh floor, backrest & front dash
  const floorGeo = new THREE.BoxGeometry(1.36, 0.1, 0.78);
  const floorMesh = new THREE.Mesh(floorGeo, crimsonLacquerMat);
  floorMesh.position.set(-0.08, 0.27, 0);

  const seatGeo = new THREE.BoxGeometry(0.52, 0.14, 0.74);
  const seatMesh = new THREE.Mesh(seatGeo, velvetMat);
  seatMesh.position.set(-0.22, 0.38, 0);

  const backGeo = new THREE.BoxGeometry(0.14, 0.52, 0.76);
  const backMesh = new THREE.Mesh(backGeo, crimsonLacquerMat);
  backMesh.position.set(-0.66, 0.58, 0);
  backMesh.rotation.z = 0.22;

  const frontCowlGeo = new THREE.CylinderGeometry(0.39, 0.39, 0.42, 14, 1, false, 0, Math.PI);
  const frontCowl = new THREE.Mesh(frontCowlGeo, crimsonLacquerMat);
  frontCowl.rotation.z = Math.PI / 2;
  frontCowl.rotation.y = Math.PI / 2;
  frontCowl.position.set(0.56, 0.42, 0);

  sleighGroup.add(floorMesh, seatMesh, backMesh, frontCowl);
  disposables.push(floorGeo, seatGeo, backGeo, frontCowlGeo);

  // Brass sleigh runners & struts
  const runnerCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.88, 0.04, 0),
    new THREE.Vector3(-0.35, 0.0, 0),
    new THREE.Vector3(0.45, 0.0, 0),
    new THREE.Vector3(0.92, 0.14, 0),
    new THREE.Vector3(1.06, 0.36, 0),
    new THREE.Vector3(0.92, 0.45, 0),
  ]);
  const runnerGeo = new THREE.TubeGeometry(runnerCurve, 28, 0.036, 8, false);
  const strutGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.24, 8);
  const trimRailGeo = new THREE.BoxGeometry(1.12, 0.04, 0.05);
  disposables.push(runnerGeo, strutGeo, trimRailGeo);

  [-0.38, 0.38].forEach((zPos) => {
    const runner = new THREE.Mesh(runnerGeo, brassMat);
    runner.position.z = zPos;
    const strutFront = new THREE.Mesh(strutGeo, brassMat);
    strutFront.position.set(0.4, 0.12, zPos);
    const strutBack = new THREE.Mesh(strutGeo, brassMat);
    strutBack.position.set(-0.46, 0.12, zPos);
    const trim = new THREE.Mesh(trimRailGeo, brassMat);
    trim.position.set(-0.06, 0.58, zPos > 0 ? zPos + 0.06 : zPos - 0.06);
    sleighGroup.add(runner, strutFront, strutBack, trim);
  });

  // Gift Sack & Presents in the back of the sleigh
  const sackGeo = new THREE.SphereGeometry(0.32, 14, 12);
  const sackMesh = new THREE.Mesh(sackGeo, sackMat);
  sackMesh.scale.set(0.95, 1.2, 1.05);
  sackMesh.position.set(-0.48, 0.62, -0.06);

  const giftBox1Geo = new THREE.BoxGeometry(0.24, 0.24, 0.24);
  const gift1 = new THREE.Mesh(giftBox1Geo, giftGreenMat);
  gift1.position.set(-0.42, 0.78, 0.19);
  gift1.rotation.set(0.18, 0.4, -0.15);

  const giftBox2Geo = new THREE.BoxGeometry(0.2, 0.2, 0.2);
  const gift2 = new THREE.Mesh(giftBox2Geo, giftBlueMat);
  gift2.position.set(-0.56, 0.85, -0.18);
  gift2.rotation.set(-0.2, -0.35, 0.22);

  sleighGroup.add(sackMesh, gift1, gift2);
  disposables.push(sackGeo, giftBox1Geo, giftBox2Geo);

  // Santa Claus Figure seated in sleigh
  const santaGroup = new THREE.Group();
  santaGroup.position.set(-0.1, 0.44, 0);

  const torsoGeo = new THREE.CylinderGeometry(0.19, 0.25, 0.46, 14);
  const torso = new THREE.Mesh(torsoGeo, santaSuitMat);
  torso.position.y = 0.23;

  const beltGeo = new THREE.CylinderGeometry(0.235, 0.24, 0.08, 14);
  const belt = new THREE.Mesh(beltGeo, darkLeatherMat);
  belt.position.y = 0.16;

  const buckleGeo = new THREE.BoxGeometry(0.05, 0.09, 0.1);
  const buckle = new THREE.Mesh(buckleGeo, brassMat);
  buckle.position.set(0.22, 0.16, 0);

  const collarFurGeo = new THREE.TorusGeometry(0.18, 0.055, 8, 16);
  const collarFur = new THREE.Mesh(collarFurGeo, whiteFurMat);
  collarFur.rotation.x = Math.PI / 2;
  collarFur.position.y = 0.45;

  const headGeo = new THREE.SphereGeometry(0.155, 14, 12);
  const head = new THREE.Mesh(headGeo, skinMat);
  head.position.set(0.02, 0.6, 0);

  const beardGeo = new THREE.ConeGeometry(0.15, 0.24, 10);
  const beard = new THREE.Mesh(beardGeo, whiteFurMat);
  beard.rotation.x = Math.PI;
  beard.rotation.z = -0.25;
  beard.position.set(0.12, 0.5, 0);

  const hatBrimGeo = new THREE.TorusGeometry(0.15, 0.045, 8, 16);
  const hatBrim = new THREE.Mesh(hatBrimGeo, whiteFurMat);
  hatBrim.rotation.x = Math.PI / 2;
  hatBrim.position.set(0.0, 0.71, 0);

  const hatConeGeo = new THREE.ConeGeometry(0.14, 0.32, 12);
  const hatCone = new THREE.Mesh(hatConeGeo, santaSuitMat);
  hatCone.position.set(-0.04, 0.85, 0);
  hatCone.rotation.z = 0.34;

  const pomGeo = new THREE.SphereGeometry(0.05, 10, 10);
  const pom = new THREE.Mesh(pomGeo, whiteFurMat);
  pom.position.set(-0.11, 0.99, 0);

  const armGeo = new THREE.CylinderGeometry(0.055, 0.05, 0.32, 8);
  const mittenGeo = new THREE.SphereGeometry(0.06, 8, 8);
  [-0.22, 0.22].forEach((zOff) => {
    const arm = new THREE.Mesh(armGeo, santaSuitMat);
    arm.position.set(0.16, 0.38, zOff);
    arm.rotation.z = -1.15;
    const mitten = new THREE.Mesh(mittenGeo, darkLeatherMat);
    mitten.position.set(0.32, 0.32, zOff * 0.82);
    santaGroup.add(arm, mitten);
  });

  santaGroup.add(torso, belt, buckle, collarFur, head, beard, hatBrim, hatCone, pom);
  sleighGroup.add(santaGroup);
  disposables.push(
    torsoGeo,
    beltGeo,
    buckleGeo,
    collarFurGeo,
    headGeo,
    beardGeo,
    hatBrimGeo,
    hatConeGeo,
    pomGeo,
    armGeo,
    mittenGeo
  );

  root.add(sleighGroup);

  // =========================================================================
  // 2. ARTICULATED GALLOPING REINDEER TEAM (facing +X)
  // =========================================================================
  const bodyGeo = new THREE.CapsuleGeometry(0.17, 0.5, 6, 12);
  const bellyGeo = new THREE.SphereGeometry(0.15, 10, 8);
  const neckGeo = new THREE.CylinderGeometry(0.085, 0.13, 0.38, 10);
  const deerHeadGeo = new THREE.SphereGeometry(0.125, 12, 10);
  const snoutGeo = new THREE.CylinderGeometry(0.055, 0.095, 0.18, 10);
  const earGeo = new THREE.ConeGeometry(0.042, 0.12, 6);
  const tailGeo = new THREE.ConeGeometry(0.05, 0.14, 6);
  const legGeo = new THREE.CylinderGeometry(0.036, 0.026, 0.42, 8);
  const hoofGeo = new THREE.CylinderGeometry(0.03, 0.034, 0.07, 8);
  const collarGeo = new THREE.TorusGeometry(0.13, 0.028, 8, 16);
  const bellGeo = new THREE.SphereGeometry(0.042, 8, 8);
  const antlerBeamGeo = new THREE.CylinderGeometry(0.015, 0.022, 0.38, 6);
  const antlerTineGeo = new THREE.CylinderGeometry(0.01, 0.014, 0.16, 6);
  const noseGeo = new THREE.SphereGeometry(0.055, 10, 10);

  disposables.push(
    bodyGeo,
    bellyGeo,
    neckGeo,
    deerHeadGeo,
    snoutGeo,
    earGeo,
    tailGeo,
    legGeo,
    hoofGeo,
    collarGeo,
    bellGeo,
    antlerBeamGeo,
    antlerTineGeo,
    noseGeo
  );

  function buildReindeer(isLead: boolean, phaseOffset: number): ReindeerRig {
    const group = new THREE.Group();

    const body = new THREE.Mesh(bodyGeo, deerCoatMat);
    body.rotation.z = Math.PI / 2;
    body.position.y = 0.46;

    const belly = new THREE.Mesh(bellyGeo, deerBellyMat);
    belly.scale.set(1.8, 0.85, 0.88);
    belly.position.set(0.0, 0.41, 0);

    const tail = new THREE.Mesh(tailGeo, whiteFurMat);
    tail.position.set(-0.42, 0.56, 0);
    tail.rotation.z = 0.7;

    const collar = new THREE.Mesh(collarGeo, crimsonLacquerMat);
    collar.position.set(0.28, 0.54, 0);
    collar.rotation.y = Math.PI / 2;
    collar.rotation.x = 0.45;

    const bell = new THREE.Mesh(bellGeo, brassMat);
    bell.position.set(0.39, 0.44, 0);

    // Head & Neck assembly
    const headGroup = new THREE.Group();
    headGroup.position.set(0.28, 0.55, 0);

    const neck = new THREE.Mesh(neckGeo, deerCoatMat);
    neck.position.set(0.07, 0.14, 0);
    neck.rotation.z = -0.38;

    const headMesh = new THREE.Mesh(deerHeadGeo, deerCoatMat);
    headMesh.position.set(0.16, 0.34, 0);

    const snout = new THREE.Mesh(snoutGeo, deerBellyMat);
    snout.rotation.z = -Math.PI / 2;
    snout.position.set(0.3, 0.31, 0);

    const nose = new THREE.Mesh(
      noseGeo,
      isLead ? rudolphNoseMat : darkLeatherMat
    );
    nose.position.set(0.4, 0.32, 0);
    if (!isLead) nose.scale.setScalar(0.65);

    [-0.08, 0.08].forEach((zSign) => {
      const ear = new THREE.Mesh(earGeo, deerCoatMat);
      ear.position.set(0.08, 0.42, zSign);
      ear.rotation.z = 0.55;
      ear.rotation.x = zSign * 4.5;

      const beam = new THREE.Mesh(antlerBeamGeo, antlerMat);
      beam.position.set(0.1, 0.62, zSign * 1.15);
      beam.rotation.z = 0.24;
      beam.rotation.x = zSign * 2.4;

      const tine1 = new THREE.Mesh(antlerTineGeo, antlerMat);
      tine1.position.set(0.14, 0.64, zSign * 1.45);
      tine1.rotation.z = -0.55;
      tine1.rotation.x = zSign * 1.6;

      const tine2 = new THREE.Mesh(antlerTineGeo, antlerMat);
      tine2.position.set(0.04, 0.72, zSign * 1.6);
      tine2.rotation.z = 0.5;
      tine2.rotation.x = zSign * 2.2;

      headGroup.add(ear, beam, tine1, tine2);
    });

    headGroup.add(neck, headMesh, snout, nose);

    const makeLeg = (x: number, z: number) => {
      const pivot = new THREE.Group();
      pivot.position.set(x, 0.38, z);
      const upper = new THREE.Mesh(legGeo, deerCoatMat);
      upper.position.y = -0.19;
      const hoof = new THREE.Mesh(hoofGeo, darkLeatherMat);
      hoof.position.y = -0.41;
      pivot.add(upper, hoof);
      return pivot;
    };

    const legFL = makeLeg(0.24, 0.11);
    const legFR = makeLeg(0.24, -0.11);
    const legBL = makeLeg(-0.24, 0.11);
    const legBR = makeLeg(-0.24, -0.11);

    group.add(body, belly, tail, collar, bell, headGroup, legFL, legFR, legBL, legBR);

    return {
      group,
      legFL,
      legFR,
      legBL,
      legBR,
      headGroup,
      phaseOffset,
    };
  }

  // 3-Reindeer Team: Two wing reindeer + Lead Rudolph ahead
  const wingLeft = buildReindeer(false, 0);
  wingLeft.group.position.set(0.35, 0.08, -0.42);

  const wingRight = buildReindeer(false, 0.55);
  wingRight.group.position.set(0.35, 0.08, 0.42);

  const leadRudolph = buildReindeer(true, 1.15);
  leadRudolph.group.position.set(1.72, 0.14, 0);
  leadRudolph.group.scale.setScalar(1.06);

  const reindeers = [wingLeft, wingRight, leadRudolph];
  root.add(wingLeft.group, wingRight.group, leadRudolph.group);

  // Golden Reins connecting Santa's hands -> Wing Reindeer -> Rudolph
  const reinLeftCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.33, 0.76, -0.18),
    new THREE.Vector3(-0.52, 0.56, -0.32),
    new THREE.Vector3(0.58, 0.62, -0.42),
    new THREE.Vector3(1.22, 0.6, -0.22),
    new THREE.Vector3(1.98, 0.68, -0.06),
  ]);
  const reinRightCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.33, 0.76, 0.18),
    new THREE.Vector3(-0.52, 0.56, 0.32),
    new THREE.Vector3(0.58, 0.62, 0.42),
    new THREE.Vector3(1.22, 0.6, 0.22),
    new THREE.Vector3(1.98, 0.68, 0.06),
  ]);
  const reinLeftGeo = new THREE.TubeGeometry(reinLeftCurve, 32, 0.015, 6, false);
  const reinRightGeo = new THREE.TubeGeometry(reinRightCurve, 32, 0.015, 6, false);
  const reinLeftMesh = new THREE.Mesh(reinLeftGeo, brassMat);
  const reinRightMesh = new THREE.Mesh(reinRightGeo, brassMat);
  root.add(reinLeftMesh, reinRightMesh);
  disposables.push(reinLeftGeo, reinRightGeo);

  // Subtle scale so the full sleigh + 3 reindeer spans ~4.8 units in world space
  root.scale.setScalar(0.88);

  const animate = (elapsed: number) => {
    // Sleigh pitches slightly with the bounding rhythm
    sleighGroup.position.y = Math.sin(elapsed * 4.2) * 0.045;
    sleighGroup.rotation.z = Math.sin(elapsed * 4.2 - 0.5) * 0.045;

    for (let i = 0; i < reindeers.length; i++) {
      const r = reindeers[i];
      const t = elapsed * 8.4 + r.phaseOffset;

      // Bounding mid-air gallop stride
      r.group.position.y =
        (i === 2 ? 0.14 : 0.08) + Math.sin(t) * 0.075;
      r.group.rotation.z = Math.cos(t) * 0.085;

      // Front legs reach forward while back legs kick back
      const frontSwing = Math.sin(t) * 0.68;
      const backSwing = -Math.sin(t + 0.45) * 0.65;

      r.legFL.rotation.z = frontSwing + 0.15;
      r.legFR.rotation.z = frontSwing * 0.85 - 0.1;
      r.legBL.rotation.z = backSwing - 0.15;
      r.legBR.rotation.z = backSwing * 0.85 + 0.1;

      r.headGroup.rotation.z = -Math.sin(t + 0.2) * 0.08;
    }
  };

  return {
    root,
    sleighGroup,
    reindeers,
    animate,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
