import * as THREE from 'three';
import { computeExplodeVector, computeStaggeredExplode } from './assemblyConfig';
import {
  createExplodeGuideLine,
  makeEndCapGeometry,
  makeHandwheelGeometry,
  makeHexCollarGeometry,
  makeHollowBallGeometry,
  makeHollowPipeGeometry,
  makeLeverGeometry,
  makeSaddleClampGeometry,
  makeSocketSleeveGeometry,
} from './geometryBuilders';
import { ProceduralTextureSet } from './pipeTextures';

export interface ExplodeEntry {
  object: THREE.Object3D;
  base: [number, number, number];
  offset: [number, number, number];
  rotBase: [number, number, number];
  rotOffset?: [number, number, number];
  staggerStart: number;
  staggerEnd: number;
  guideLine?: THREE.Line;
  labelKey?: string;
}

export interface SharedMaterialRig {
  pprPipeMat: THREE.MeshPhysicalMaterial;
  pprBodyMat: THREE.MeshPhysicalMaterial;
  pprSocketMat: THREE.MeshPhysicalMaterial;
  uvPipeMat: THREE.MeshPhysicalMaterial;
  uvFittingMat: THREE.MeshPhysicalMaterial;
  innerBoreMat: THREE.MeshStandardMaterial;
  ballBoreMat: THREE.MeshStandardMaterial;
  chromeMat: THREE.MeshPhysicalMaterial;
  brassMat: THREE.MeshPhysicalMaterial;
  brassSmoothMat: THREE.MeshPhysicalMaterial;
  handwheelMat: THREE.MeshPhysicalMaterial;
  leverMat: THREE.MeshPhysicalMaterial;
  stripeMat: THREE.MeshStandardMaterial;
  clampMat: THREE.MeshStandardMaterial;
  clampBoltMat: THREE.MeshPhysicalMaterial;
  gasketMat: THREE.MeshStandardMaterial;
  ptfeMat: THREE.MeshStandardMaterial;
  guideLineMat: THREE.LineDashedMaterial;
  guideAccentMat: THREE.LineDashedMaterial;
  textures: ProceduralTextureSet;
}

export interface BuiltModel {
  group: THREE.Group;
  explodeEntries: ExplodeEntry[];
  guideLines: THREE.Line[];
  valveLevers: THREE.Object3D[];
  valveBalls: THREE.Object3D[];
  handwheels: THREE.Object3D[];
  trackGeom: <T extends THREE.BufferGeometry>(g: T) => T;
  geometries: THREE.BufferGeometry[];
  materials: THREE.Material[];
}

export function createModelContainer(name: string): {
  group: THREE.Group;
  explodeEntries: ExplodeEntry[];
  guideLines: THREE.Line[];
  valveLevers: THREE.Object3D[];
  valveBalls: THREE.Object3D[];
  handwheels: THREE.Object3D[];
  geometries: THREE.BufferGeometry[];
  materials: THREE.Material[];
  trackGeom: <T extends THREE.BufferGeometry>(g: T) => T;
  trackMat: <T extends THREE.Material>(m: T) => T;
  enableShadows: (mesh: THREE.Mesh) => THREE.Mesh;
  registerExplode: (
    object: THREE.Object3D,
    offset: [number, number, number],
    opts?: {
      rotOffset?: [number, number, number];
      stagger?: [number, number];
      guideMat?: THREE.LineDashedMaterial;
      guideStartOffset?: [number, number, number];
      labelKey?: string;
    }
  ) => void;
} {
  const group = new THREE.Group();
  group.name = name;
  const explodeEntries: ExplodeEntry[] = [];
  const guideLines: THREE.Line[] = [];
  const valveLevers: THREE.Object3D[] = [];
  const valveBalls: THREE.Object3D[] = [];
  const handwheels: THREE.Object3D[] = [];
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const trackGeom = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };
  const enableShadows = (mesh: THREE.Mesh) => {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  };

  const registerExplode = (
    object: THREE.Object3D,
    offset: [number, number, number],
    opts?: {
      rotOffset?: [number, number, number];
      stagger?: [number, number];
      guideMat?: THREE.LineDashedMaterial;
      guideStartOffset?: [number, number, number];
      labelKey?: string;
    }
  ) => {
    const base: [number, number, number] = [
      object.position.x,
      object.position.y,
      object.position.z,
    ];
    const rotBase: [number, number, number] = [
      object.rotation.x,
      object.rotation.y,
      object.rotation.z,
    ];
    const [staggerStart, staggerEnd] = opts?.stagger ?? [0, 1];
    let guideLine: THREE.Line | undefined;

    if (opts?.guideMat) {
      const startOff = opts.guideStartOffset ?? [0, 0, 0];
      const startVec = new THREE.Vector3(
        base[0] + startOff[0],
        base[1] + startOff[1],
        base[2] + startOff[2]
      );
      const endVec = new THREE.Vector3(base[0] + offset[0], base[1] + offset[1], base[2] + offset[2]);
      guideLine = createExplodeGuideLine(startVec, endVec, opts.guideMat);
      trackGeom(guideLine.geometry);
      guideLine.visible = false;
      guideLines.push(guideLine);
      group.add(guideLine);
    }

    explodeEntries.push({
      object,
      base,
      offset,
      rotBase,
      rotOffset: opts?.rotOffset,
      staggerStart,
      staggerEnd,
      guideLine,
      labelKey: opts?.labelKey,
    });
  };

  return {
    group,
    explodeEntries,
    guideLines,
    valveLevers,
    valveBalls,
    handwheels,
    geometries,
    materials,
    trackGeom,
    trackMat,
    enableShadows,
    registerExplode,
  };
}

export function applyExplodeAndGuides(
  entries: ExplodeEntry[],
  guideLines: THREE.Line[],
  explode: number,
  showGuides: boolean,
  guideMat: THREE.LineDashedMaterial,
  guideAccentMat: THREE.LineDashedMaterial
) {
  const showLines = showGuides && explode > 0.015;
  guideMat.opacity = showLines ? THREE.MathUtils.clamp(explode * 1.0, 0, 0.85) : 0;
  guideAccentMat.opacity = showLines ? THREE.MathUtils.clamp(explode * 1.1, 0, 0.95) : 0;

  for (let i = 0; i < guideLines.length; i++) {
    guideLines[i].visible = showLines;
  }

  for (let i = 0; i < entries.length; i++) {
    const e = entries[i];
    const t = computeStaggeredExplode(explode, e.staggerStart, e.staggerEnd);
    const [x, y, z] = computeExplodeVector(
      e.base[0],
      e.base[1],
      e.base[2],
      e.offset[0],
      e.offset[1],
      e.offset[2],
      t
    );
    e.object.position.set(x, y, z);

    if (e.rotOffset) {
      e.object.rotation.set(
        e.rotBase[0] + e.rotOffset[0] * t,
        e.rotBase[1] + e.rotOffset[1] * t,
        e.rotBase[2] + e.rotOffset[2] * t
      );
    }

    if (e.guideLine && showLines) {
      const posAttr = e.guideLine.geometry.attributes.position as THREE.BufferAttribute;
      posAttr.setXYZ(1, x, y, z);
      posAttr.needsUpdate = true;
      e.guideLine.computeLineDistances();
    }
  }
}

function addFloorPedestal(
  c: ReturnType<typeof createModelContainer>,
  rig: SharedMaterialRig,
  shadowSize: [number, number],
  ringRadius: number
) {
  const shadowGeo = c.trackGeom(new THREE.PlaneGeometry(shadowSize[0], shadowSize[1]));
  const shadowMat = c.trackMat(
    new THREE.MeshBasicMaterial({
      map: rig.textures.contactShadowMap,
      transparent: true,
      depthWrite: false,
      opacity: 0.86,
    })
  );
  const contactShadow = new THREE.Mesh(shadowGeo, shadowMat);
  contactShadow.rotation.x = -Math.PI / 2;
  contactShadow.position.set(0, 0.002, 0);
  c.group.add(contactShadow);

  const stageSize = (ringRadius + 0.12) * 2.04;
  const stageGeo = c.trackGeom(new THREE.PlaneGeometry(stageSize, stageSize));
  const stageMat = c.trackMat(
    new THREE.MeshBasicMaterial({
      map: rig.textures.stageDiscMap,
      transparent: true,
      depthWrite: false,
      opacity: 0.78,
    })
  );
  const stageDisc = new THREE.Mesh(stageGeo, stageMat);
  stageDisc.rotation.x = -Math.PI / 2;
  stageDisc.position.set(0, 0.004, 0);
  c.group.add(stageDisc);
}

/** 2. Hero Cutaway / Exploded PPR Stop Valve (SKU 11800) */
export function buildStopValveModel(rig: SharedMaterialRig): BuiltModel {
  const c = createModelContainer('stopValveModel');
  const axisY = 0.72;
  const pipeR = 0.31;
  const innerR = 0.21;
  const sockR = 0.42;

  addFloorPedestal(c, rig, [7.2, 6.2], 2.25);

  // Heavy grounded saddle cradle supporting both ends flush to y=0
  const saddleGeo = c.trackGeom(makeSaddleClampGeometry(pipeR, axisY, 0.28));
  const boltGeo = c.trackGeom(new THREE.CylinderGeometry(0.036, 0.036, 0.04, 6));
  [-1.02, 1.02].forEach((sx) => {
    const sg = new THREE.Group();
    sg.position.set(sx, 0, 0);
    const body = c.enableShadows(new THREE.Mesh(saddleGeo, rig.clampMat));
    body.rotation.y = Math.PI / 2;
    sg.add(body);
    const b1 = c.enableShadows(new THREE.Mesh(boltGeo, rig.clampBoltMat));
    b1.position.set(0, 0.125, pipeR + 0.115);
    const b2 = c.enableShadows(new THREE.Mesh(boltGeo, rig.clampBoltMat));
    b2.position.set(0, 0.125, -(pipeR + 0.115));
    sg.add(b1, b2);
    c.group.add(sg);
  });

  // Main PPR Globe Valve Body (anchored center)
  const coreGroup = new THREE.Group();
  coreGroup.position.set(0, axisY, 0);

  const globe = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.SphereGeometry(0.56, 48, 34)), rig.pprBodyMat)
  );
  globe.scale.set(1.14, 0.96, 0.98);
  coreGroup.add(globe);

  const sockGeo = c.trackGeom(makeSocketSleeveGeometry(0.48, sockR, pipeR + 0.002));
  const leftSock = c.enableShadows(new THREE.Mesh(sockGeo, rig.pprSocketMat));
  leftSock.rotation.z = Math.PI / 2;
  leftSock.position.set(-0.56, 0, 0);
  const rightSock = c.enableShadows(new THREE.Mesh(sockGeo, rig.pprSocketMat));
  rightSock.rotation.z = Math.PI / 2;
  rightSock.position.set(0.56, 0, 0);
  coreGroup.add(leftSock, rightSock);

  // Vertical valve turret neck
  const neck = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.CylinderGeometry(0.32, 0.37, 0.48, 44)), rig.pprBodyMat)
  );
  neck.position.set(0, 0.44, 0);
  coreGroup.add(neck);

  const topFlange = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.CylinderGeometry(0.365, 0.365, 0.1, 44)), rig.pprSocketMat)
  );
  topFlange.position.set(0, 0.68, 0);
  coreGroup.add(topFlange);

  // Subtle brass inner seat rim peeking inside bore
  const boreRim = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.TorusGeometry(0.24, 0.025, 16, 40)), rig.brassSmoothMat)
  );
  boreRim.rotation.x = Math.PI / 2;
  boreRim.position.set(0, 0.735, 0);
  coreGroup.add(boreRim);

  c.group.add(coreGroup);

  // Left & Right explodable pipe stubs with visible chamfered bore
  const stubGeo = c.trackGeom(makeHollowPipeGeometry(0.95, pipeR, innerR));
  const boreGeo = c.trackGeom(new THREE.CylinderGeometry(innerR - 0.01, innerR - 0.01, 0.50, 32, 1, true));
  const leftStub = new THREE.Group();
  leftStub.position.set(-1.12, axisY, 0);
  const lsMesh = c.enableShadows(new THREE.Mesh(stubGeo, rig.pprPipeMat));
  lsMesh.rotation.z = Math.PI / 2;
  const lsBore = new THREE.Mesh(boreGeo, rig.innerBoreMat);
  lsBore.rotation.z = Math.PI / 2;
  lsBore.position.set(-0.18, 0, 0);
  leftStub.add(lsMesh, lsBore);
  c.group.add(leftStub);
  c.registerExplode(leftStub, [-0.62, 0, 0], {
    stagger: [0.05, 0.8],
    guideMat: rig.guideLineMat,
    labelKey: 'leftStub',
  });

  const rightStub = new THREE.Group();
  rightStub.position.set(1.12, axisY, 0);
  const rsMesh = c.enableShadows(new THREE.Mesh(stubGeo, rig.pprPipeMat));
  rsMesh.rotation.z = Math.PI / 2;
  const rsBore = new THREE.Mesh(boreGeo, rig.innerBoreMat);
  rsBore.rotation.z = Math.PI / 2;
  rsBore.position.set(0.18, 0, 0);
  rightStub.add(rsMesh, rsBore);
  c.group.add(rightStub);
  c.registerExplode(rightStub, [0.62, 0, 0], {
    stagger: [0.05, 0.8],
    guideMat: rig.guideLineMat,
  });

  // Internal Brass Valve Seat Ring (revealed on explode)
  const seatGroup = new THREE.Group();
  seatGroup.position.set(0, axisY + 0.56, 0);
  const seatRing = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeHollowPipeGeometry(0.16, 0.25, 0.145, 0.015, 48, 'thread')), rig.brassMat)
  );
  seatGroup.add(seatRing);
  const seatOring = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.TorusGeometry(0.245, 0.024, 16, 36)), rig.gasketMat)
  );
  seatOring.rotation.x = Math.PI / 2;
  seatOring.position.set(0, 0.06, 0);
  seatGroup.add(seatOring);
  c.group.add(seatGroup);
  c.registerExplode(seatGroup, [0, 0.18, 0], {
    stagger: [0.22, 0.88],
    guideMat: rig.guideAccentMat,
  });

  // Internal EPDM Disc Seal + Brass Carrier
  const discGroup = new THREE.Group();
  discGroup.position.set(0, axisY + 0.64, 0);
  const rubberDisc = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.CylinderGeometry(0.205, 0.205, 0.058, 36)), rig.gasketMat)
  );
  const brassCarrier = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.CylinderGeometry(0.155, 0.175, 0.075, 32)), rig.brassSmoothMat)
  );
  brassCarrier.position.set(0, 0.058, 0);
  discGroup.add(rubberDisc, brassCarrier);
  c.group.add(discGroup);
  c.registerExplode(discGroup, [0, 0.36, 0], {
    stagger: [0.18, 0.82],
    guideMat: rig.guideAccentMat,
    labelKey: 'disc',
  });

  // Matte White PTFE Packing Ring
  const ptfeGroup = new THREE.Group();
  ptfeGroup.position.set(0, axisY + 0.72, 0);
  const ptfeWasher = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeHollowPipeGeometry(0.065, 0.22, 0.115, 0.008)), rig.ptfeMat)
  );
  ptfeGroup.add(ptfeWasher);
  c.group.add(ptfeGroup);
  c.registerExplode(ptfeGroup, [0, 0.52, 0], {
    stagger: [0.14, 0.78],
    guideMat: rig.guideLineMat,
  });

  // Chrome Hex Bonnet + Threaded Brass Rising Spindle (unscrews during explode)
  const bonnetGroup = new THREE.Group();
  bonnetGroup.position.set(0, axisY + 0.76, 0);
  const bonnetHex = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeHexCollarGeometry(0.31, 0.125, 0.18, 0.025)), rig.chromeMat)
  );
  bonnetHex.rotation.x = Math.PI / 2;
  bonnetHex.position.set(0, 0.09, 0);
  const chromeBarrel = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.CylinderGeometry(0.195, 0.215, 0.3, 40)), rig.chromeMat)
  );
  chromeBarrel.position.set(0, 0.28, 0);
  const risingStem = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.CylinderGeometry(0.092, 0.092, 0.56, 32)), rig.brassMat)
  );
  risingStem.position.set(0, 0.44, 0);
  bonnetGroup.add(bonnetHex, chromeBarrel, risingStem);
  c.group.add(bonnetGroup);
  c.registerExplode(bonnetGroup, [0, 0.70, 0], {
    rotOffset: [0, Math.PI * 0.75, 0],
    stagger: [0.08, 0.74],
    guideMat: rig.guideLineMat,
    labelKey: 'bonnet',
  });

  // Gland Hex Nut
  const glandGroup = new THREE.Group();
  glandGroup.position.set(0, axisY + 1.16, 0);
  const glandNut = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeHexCollarGeometry(0.22, 0.098, 0.12, 0.018)), rig.chromeMat)
  );
  glandNut.rotation.x = Math.PI / 2;
  glandGroup.add(glandNut);
  c.group.add(glandGroup);
  c.registerExplode(glandGroup, [0, 0.94, 0], {
    rotOffset: [0, -Math.PI * 0.65, 0],
    stagger: [0.04, 0.68],
    guideMat: rig.guideLineMat,
  });

  // Signature 5-Lobe Glossy Red Handwheel
  const wheelPivot = new THREE.Group();
  wheelPivot.position.set(0, axisY + 1.44, 0);
  const wheelBody = new THREE.Group();
  const hwMesh = c.enableShadows(new THREE.Mesh(c.trackGeom(makeHandwheelGeometry(1.32)), rig.handwheelMat));
  const hwHub = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.CylinderGeometry(0.23, 0.215, 0.09, 40)), rig.handwheelMat)
  );
  hwHub.position.set(0, -0.012, 0);
  wheelBody.add(hwMesh, hwHub);
  wheelPivot.add(wheelBody);
  c.handwheels.push(wheelBody);
  c.group.add(wheelPivot);
  c.registerExplode(wheelPivot, [0, 1.12, 0], {
    rotOffset: [0, Math.PI * 0.55, 0],
    stagger: [0.0, 0.62],
    guideMat: rig.guideLineMat,
    labelKey: 'handwheel',
  });

  // Top Chrome Center Cap & Brass Fastening Screw
  const capGroup = new THREE.Group();
  capGroup.position.set(0, axisY + 1.52, 0);
  const capDisc = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.CylinderGeometry(0.125, 0.125, 0.072, 36)), rig.chromeMat)
  );
  const capBolt = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.CylinderGeometry(0.058, 0.058, 0.042, 6)), rig.brassSmoothMat)
  );
  capBolt.position.set(0, 0.05, 0);
  capGroup.add(capDisc, capBolt);
  c.group.add(capGroup);
  c.registerExplode(capGroup, [0, 1.36, 0], {
    rotOffset: [0, -Math.PI, 0],
    stagger: [0.0, 0.52],
    guideMat: rig.guideAccentMat,
    labelKey: 'cap',
  });

  return {
    group: c.group,
    explodeEntries: c.explodeEntries,
    guideLines: c.guideLines,
    valveLevers: c.valveLevers,
    valveBalls: c.valveBalls,
    handwheels: c.handwheels,
    trackGeom: c.trackGeom,
    geometries: c.geometries,
    materials: c.materials,
  };
}

/** 3. Hero Engineered Union Ball Valve (SKU 11920) with Rotating Hollow-Port Chrome Sphere */
export function buildBallValveModel(rig: SharedMaterialRig): BuiltModel {
  const c = createModelContainer('ballValveModel');
  const axisY = 0.72;
  const pipeR = 0.285;
  const innerR = 0.195;

  addFloorPedestal(c, rig, [8.2, 6.2], 2.55);

  // Twin low-profile cradle supports
  const saddleGeo = c.trackGeom(makeSaddleClampGeometry(pipeR, axisY, 0.26));
  [-1.36, 1.36].forEach((sx) => {
    const sg = new THREE.Group();
    sg.position.set(sx, 0, 0);
    const body = c.enableShadows(new THREE.Mesh(saddleGeo, rig.clampMat));
    body.rotation.y = Math.PI / 2;
    sg.add(body);
    c.group.add(sg);
  });

  // Central Valve Body
  const bodyGroup = new THREE.Group();
  bodyGroup.position.set(0, axisY, 0);

  const shell = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.SphereGeometry(0.56, 48, 34)), rig.pprBodyMat)
  );
  shell.scale.set(1.16, 0.98, 1.0);
  bodyGroup.add(shell);

  // Machined union shoulder rings
  const shGeo = c.trackGeom(makeHollowPipeGeometry(0.16, 0.44, 0.3, 0.015));
  const lSh = c.enableShadows(new THREE.Mesh(shGeo, rig.pprSocketMat));
  lSh.rotation.z = Math.PI / 2;
  lSh.position.set(-0.56, 0, 0);
  const rSh = c.enableShadows(new THREE.Mesh(shGeo, rig.pprSocketMat));
  rSh.rotation.z = Math.PI / 2;
  rSh.position.set(0.56, 0, 0);
  bodyGroup.add(lSh, rSh);

  // Turret neck for stem
  const neck = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.CylinderGeometry(0.22, 0.29, 0.46, 36)), rig.pprBodyMat)
  );
  neck.position.set(0, 0.48, 0);
  bodyGroup.add(neck);
  c.group.add(bodyGroup);

  // Internal Gleaming Chrome Hollow-Port Sphere Ball (lifts forward on explode + turns with valveOpen!)
  const ballExplodeWrap = new THREE.Group();
  ballExplodeWrap.position.set(0, axisY, 0);
  const ballSpinPivot = new THREE.Group();
  const hollowBall = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeHollowBallGeometry(0.32, 0.185)), rig.chromeMat)
  );
  const ballDarkBore = new THREE.Mesh(
    c.trackGeom(new THREE.CylinderGeometry(0.175, 0.175, 0.522, 32, 1, true)),
    rig.ballBoreMat
  );
  ballDarkBore.rotation.z = Math.PI / 2;
  ballSpinPivot.add(hollowBall, ballDarkBore);
  ballExplodeWrap.add(ballSpinPivot);
  c.valveBalls.push(ballSpinPivot);
  c.group.add(ballExplodeWrap);
  c.registerExplode(ballExplodeWrap, [0, 0.22, 1.05], {
    stagger: [0.22, 0.9],
    guideMat: rig.guideAccentMat,
    labelKey: 'ball',
  });

  // Symmetrical left/right union disassembly stacks
  const ptfeSeatGeo = c.trackGeom(makeHollowPipeGeometry(0.085, 0.31, 0.195, 0.01));
  const oRingGeo = c.trackGeom(new THREE.TorusGeometry(0.335, 0.028, 16, 40));
  const unionNutGeo = c.trackGeom(makeHexCollarGeometry(0.51, 0.31, 0.24, 0.028));
  const weldCollarGeo = c.trackGeom(makeSocketSleeveGeometry(0.42, 0.41, pipeR + 0.002));

  [-1, 1].forEach((dir) => {
    // White PTFE Seal Seat
    const seat = new THREE.Group();
    seat.position.set(dir * 0.44, axisY, 0);
    const sm = c.enableShadows(new THREE.Mesh(ptfeSeatGeo, rig.ptfeMat));
    sm.rotation.z = Math.PI / 2;
    seat.add(sm);
    c.group.add(seat);
    c.registerExplode(seat, [dir * 0.42, 0, 0], {
      stagger: [0.25, 0.9],
      guideMat: rig.guideAccentMat,
    });

    // EPDM O-Ring
    const oring = new THREE.Group();
    oring.position.set(dir * 0.56, axisY, 0);
    const om = c.enableShadows(new THREE.Mesh(oRingGeo, rig.gasketMat));
    om.rotation.y = Math.PI / 2;
    oring.add(om);
    c.group.add(oring);
    c.registerExplode(oring, [dir * 0.78, 0, 0], {
      stagger: [0.16, 0.82],
      guideMat: rig.guideLineMat,
    });

    // Chrome Hex Union Nut (unscrews radially while sliding)
    const nut = new THREE.Group();
    nut.position.set(dir * 0.68, axisY, 0);
    const nm = c.enableShadows(new THREE.Mesh(unionNutGeo, rig.chromeMat));
    nm.rotation.y = Math.PI / 2;
    nut.add(nm);
    c.group.add(nut);
    c.registerExplode(nut, [dir * 1.12, 0, 0], {
      rotOffset: [dir * Math.PI * 0.75, 0, 0],
      stagger: [0.06, 0.7],
      guideMat: rig.guideLineMat,
      labelKey: dir === 1 ? 'rightNut' : undefined,
    });

    // Green PPR Socket Weld Collar + Pipe Stub
    const collar = new THREE.Group();
    collar.position.set(dir * 0.96, axisY, 0);
    const cm = c.enableShadows(new THREE.Mesh(weldCollarGeo, rig.pprSocketMat));
    cm.rotation.z = Math.PI / 2;
    collar.add(cm);
    const stub = c.enableShadows(
      new THREE.Mesh(c.trackGeom(makeHollowPipeGeometry(0.48, pipeR, innerR, 0.018, 48, 'solid')), rig.pprPipeMat)
    );
    stub.rotation.z = Math.PI / 2;
    stub.position.set(dir * 0.34, 0, 0);
    collar.add(stub);
    c.group.add(collar);
    c.registerExplode(collar, [dir * 1.48, 0, 0], {
      stagger: [0.0, 0.64],
      guideMat: rig.guideLineMat,
      labelKey: dir === -1 ? 'leftCollar' : undefined,
    });
  });

  // Stainless Stem + Twin O-Rings
  const stemGroup = new THREE.Group();
  stemGroup.position.set(0, axisY + 0.68, 0);
  const stemRod = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.CylinderGeometry(0.11, 0.11, 0.42, 32)), rig.chromeMat)
  );
  const stemRing1 = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.TorusGeometry(0.118, 0.018, 12, 28)), rig.gasketMat)
  );
  stemRing1.rotation.x = Math.PI / 2;
  stemRing1.position.set(0, -0.06, 0);
  const stemRing2 = stemRing1.clone();
  stemRing2.position.set(0, 0.06, 0);
  stemGroup.add(stemRod, stemRing1, stemRing2);
  c.group.add(stemGroup);
  c.registerExplode(stemGroup, [0, 0.44, 0], {
    stagger: [0.15, 0.78],
    guideMat: rig.guideLineMat,
    labelKey: 'stem',
  });

  // Ergonomic Blue Quarter-Turn Paddle Lever
  const leverExplode = new THREE.Group();
  leverExplode.position.set(0, axisY + 0.9, 0);
  const leverPivot = new THREE.Group();
  const leverMesh = c.enableShadows(new THREE.Mesh(c.trackGeom(makeLeverGeometry(1.18)), rig.leverMat));
  const leverStripe = new THREE.Mesh(
    c.trackGeom(new THREE.BoxGeometry(0.66, 0.014, 0.056)),
    rig.stripeMat
  );
  leverStripe.position.set(0.62, 0.105, 0);
  leverPivot.add(leverMesh, leverStripe);
  leverExplode.add(leverPivot);
  c.valveLevers.push(leverPivot);
  c.group.add(leverExplode);
  c.registerExplode(leverExplode, [0, 0.78, 0], {
    stagger: [0.04, 0.66],
    guideMat: rig.guideLineMat,
    labelKey: 'lever',
  });

  // Chrome Locking Bolt
  const boltTop = new THREE.Group();
  boltTop.position.set(0, axisY + 1.02, 0);
  const topScrew = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.CylinderGeometry(0.088, 0.088, 0.08, 6)), rig.brassSmoothMat)
  );
  boltTop.add(topScrew);
  c.group.add(boltTop);
  c.registerExplode(boltTop, [0, 1.04, 0], {
    rotOffset: [0, Math.PI, 0],
    stagger: [0.0, 0.54],
    guideMat: rig.guideAccentMat,
  });

  return {
    group: c.group,
    explodeEntries: c.explodeEntries,
    guideLines: c.guideLines,
    valveLevers: c.valveLevers,
    valveBalls: c.valveBalls,
    handwheels: c.handwheels,
    trackGeom: c.trackGeom,
    geometries: c.geometries,
    materials: c.materials,
  };
}

/** 4. Brass Transition Tee & Hex Male Adapter (SKU 11411 / 11702) */
export function buildTeeAdapterModel(rig: SharedMaterialRig): BuiltModel {
  const c = createModelContainer('teeAdapterModel');
  const axisY = 0.68;
  const pipeR = 0.305;
  const innerR = 0.2;
  const sockR = 0.425;

  addFloorPedestal(c, rig, [7.6, 6.2], 2.35);

  // Two grounded cradles: left pipe stub cradle + right tee socket shoulder cradle
  const leftSaddleGeo = c.trackGeom(makeSaddleClampGeometry(pipeR, axisY, 0.24));
  const leftSaddle = new THREE.Group();
  leftSaddle.position.set(-1.18, 0, 0);
  const leftSaddleBody = c.enableShadows(new THREE.Mesh(leftSaddleGeo, rig.clampMat));
  leftSaddleBody.rotation.y = Math.PI / 2;
  leftSaddle.add(leftSaddleBody);
  c.group.add(leftSaddle);

  const rightSaddleGeo = c.trackGeom(makeSaddleClampGeometry(sockR, axisY, 0.13));
  const rightSaddle = new THREE.Group();
  rightSaddle.position.set(0.48, 0, 0);
  const rightSaddleBody = c.enableShadows(new THREE.Mesh(rightSaddleGeo, rig.clampMat));
  rightSaddleBody.rotation.y = Math.PI / 2;
  rightSaddle.add(rightSaddleBody);
  c.group.add(rightSaddle);

  // Main Equal Tee Body (anchored center)
  const teeGroup = new THREE.Group();
  teeGroup.position.set(0, axisY, 0);
  const runBody = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeSocketSleeveGeometry(1.16, sockR, innerR)), rig.pprBodyMat)
  );
  runBody.rotation.z = Math.PI / 2;
  const riserBody = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeSocketSleeveGeometry(0.76, sockR - 0.015, innerR)), rig.pprBodyMat)
  );
  riserBody.position.set(0, 0.34, 0);
  const frontBranch = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeSocketSleeveGeometry(0.58, sockR - 0.02, innerR)), rig.pprSocketMat)
  );
  frontBranch.rotation.x = Math.PI / 2;
  frontBranch.position.set(0, 0, 0.28);
  teeGroup.add(runBody, riserBody, frontBranch);
  c.group.add(teeGroup);

  // -X: Socket Coupler + Pipe Stub
  const leftAssembly = new THREE.Group();
  leftAssembly.position.set(-1.02, axisY, 0);
  const lp = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeHollowPipeGeometry(0.92, pipeR, innerR)), rig.pprPipeMat)
  );
  lp.rotation.z = Math.PI / 2;
  const lc = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeSocketSleeveGeometry(0.46, sockR - 0.02, pipeR + 0.002)), rig.pprSocketMat)
  );
  lc.rotation.z = Math.PI / 2;
  lc.position.set(0.32, 0, 0);
  leftAssembly.add(lp, lc);
  c.group.add(leftAssembly);
  c.registerExplode(leftAssembly, [-0.82, 0, 0], {
    stagger: [0.05, 0.78],
    guideMat: rig.guideLineMat,
    labelKey: 'leftStub',
  });

  // +X: Internal EPDM Gasket -> Hex Brass Shoulder -> 20-Tooth Brass Male Adapter
  const gasketX = new THREE.Group();
  gasketX.position.set(0.62, axisY, 0);
  const gxMesh = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.TorusGeometry(0.28, 0.028, 16, 36)), rig.gasketMat)
  );
  gxMesh.rotation.y = Math.PI / 2;
  gasketX.add(gxMesh);
  c.group.add(gasketX);
  c.registerExplode(gasketX, [0.46, 0, 0], {
    stagger: [0.18, 0.85],
    guideMat: rig.guideAccentMat,
  });

  const hexAdapter = new THREE.Group();
  hexAdapter.position.set(0.84, axisY, 0);
  const pprHex = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeHexCollarGeometry(0.48, 0.25, 0.34, 0.028)), rig.pprSocketMat)
  );
  pprHex.rotation.y = Math.PI / 2;
  const brassHex = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeHexCollarGeometry(0.35, 0.19, 0.16, 0.018)), rig.brassSmoothMat)
  );
  brassHex.rotation.y = Math.PI / 2;
  brassHex.position.set(0.22, 0, 0);
  hexAdapter.add(pprHex, brassHex);
  c.group.add(hexAdapter);
  c.registerExplode(hexAdapter, [0.88, 0, 0], {
    rotOffset: [Math.PI * 0.65, 0, 0],
    stagger: [0.08, 0.72],
    guideMat: rig.guideLineMat,
  });

  const brassMale = new THREE.Group();
  brassMale.position.set(1.26, axisY, 0);
  const threadSleeve = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeHollowPipeGeometry(0.54, 0.285, 0.19, 0.018, 56, 'thread')), rig.brassMat)
  );
  threadSleeve.rotation.z = Math.PI / 2;
  const bore = new THREE.Mesh(
    c.trackGeom(new THREE.CylinderGeometry(0.178, 0.178, 0.50, 32, 1, true)),
    rig.innerBoreMat
  );
  bore.rotation.z = Math.PI / 2;
  brassMale.add(threadSleeve, bore);
  c.group.add(brassMale);
  c.registerExplode(brassMale, [1.34, 0, 0], {
    rotOffset: [Math.PI * 1.1, 0, 0],
    stagger: [0.0, 0.62],
    guideMat: rig.guideAccentMat,
    labelKey: 'brassMale',
  });

  // +Y: Female Brass Threaded Crown + PTFE Seal Ring
  const topPtfe = new THREE.Group();
  topPtfe.position.set(0, axisY + 0.74, 0);
  const tpMesh = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeHollowPipeGeometry(0.08, 0.29, 0.2, 0.01)), rig.ptfeMat)
  );
  topPtfe.add(tpMesh);
  c.group.add(topPtfe);
  c.registerExplode(topPtfe, [0, 0.52, 0], {
    stagger: [0.22, 0.86],
    guideMat: rig.guideLineMat,
    labelKey: 'topPtfe',
  });

  const femaleCrown = new THREE.Group();
  femaleCrown.position.set(0, axisY + 0.84, 0);
  const crownHex = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeHexCollarGeometry(0.42, 0.21, 0.2, 0.022)), rig.brassSmoothMat)
  );
  crownHex.rotation.x = Math.PI / 2;
  const crownThread = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeHollowPipeGeometry(0.32, 0.305, 0.205, 0.015, 56, 'thread')), rig.brassMat)
  );
  crownThread.position.set(0, 0.14, 0);
  femaleCrown.add(crownHex, crownThread);
  c.group.add(femaleCrown);
  c.registerExplode(femaleCrown, [0, 1.08, 0], {
    rotOffset: [0, -Math.PI * 0.8, 0],
    stagger: [0.04, 0.68],
    guideMat: rig.guideAccentMat,
    labelKey: 'crown',
  });

  // +Z: Domed End Cap / Red Test Plug on Front Branch
  const endPlug = new THREE.Group();
  endPlug.position.set(0, axisY, 0.56);
  const plugMesh = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeEndCapGeometry(pipeR - 0.01, 0.52)), rig.handwheelMat)
  );
  plugMesh.rotation.x = Math.PI / 2;
  endPlug.add(plugMesh);
  c.group.add(endPlug);
  c.registerExplode(endPlug, [0, 0, 0.92], {
    rotOffset: [0, 0, Math.PI * 0.8],
    stagger: [0.0, 0.66],
    guideMat: rig.guideLineMat,
    labelKey: 'endPlug',
  });

  return {
    group: c.group,
    explodeEntries: c.explodeEntries,
    guideLines: c.guideLines,
    valveLevers: c.valveLevers,
    valveBalls: c.valveBalls,
    handwheels: c.handwheels,
    trackGeom: c.trackGeom,
    geometries: c.geometries,
    materials: c.materials,
  };
}

/** 5. Custom Multi-Outlet Distribution Header Manifold */
export function buildHeaderModel(rig: SharedMaterialRig): BuiltModel {
  const c = createModelContainer('headerModel');
  const axisY = 0.62;
  const headerR = 0.34;
  const headerInner = 0.24;

  addFloorPedestal(c, rig, [10.4, 5.8], 3.15);

  // Heavy twin saddle rack grounded flush to y=0
  const rackGeo = c.trackGeom(makeSaddleClampGeometry(headerR, axisY, 0.24));
  [-2.11, 2.11].forEach((sx) => {
    const sg = new THREE.Group();
    sg.position.set(sx, 0, 0);
    const body = c.enableShadows(new THREE.Mesh(rackGeo, rig.clampMat));
    body.rotation.y = Math.PI / 2;
    sg.add(body);
    c.group.add(sg);
  });

  // Main DN-63 Horizontal Distribution Pipe
  const mainPipe = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeHollowPipeGeometry(4.8, headerR, headerInner)), rig.pprPipeMat)
  );
  mainPipe.rotation.z = Math.PI / 2;
  mainPipe.rotation.x = 0.45;
  mainPipe.position.set(0, axisY, 0);
  c.group.add(mainPipe);

  // -X: Flanged Brass Inlet Assembly
  const inletGroup = new THREE.Group();
  inletGroup.position.set(-2.45, axisY, 0);
  const flangeHex = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeHexCollarGeometry(0.52, 0.26, 0.22, 0.024)), rig.chromeMat)
  );
  flangeHex.rotation.y = Math.PI / 2;
  const brassInlet = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeHollowPipeGeometry(0.46, 0.3, 0.21, 0.016, 52, 'thread')), rig.brassMat)
  );
  brassInlet.rotation.z = Math.PI / 2;
  brassInlet.position.set(-0.28, 0, 0);
  inletGroup.add(flangeHex, brassInlet);
  c.group.add(inletGroup);
  c.registerExplode(inletGroup, [-0.82, 0, 0], {
    rotOffset: [-Math.PI * 0.6, 0, 0],
    stagger: [0.0, 0.72],
    guideMat: rig.guideAccentMat,
    labelKey: 'inlet',
  });

  // +X: Domed Weld End Cap
  const capGroup = new THREE.Group();
  capGroup.position.set(2.38, axisY, 0);
  const capMesh = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeEndCapGeometry(headerR + 0.045, 0.46)), rig.pprSocketMat)
  );
  capMesh.rotation.z = -Math.PI / 2;
  capGroup.add(capMesh);
  c.group.add(capGroup);
  c.registerExplode(capGroup, [0.76, 0, 0], {
    stagger: [0.05, 0.74],
    guideMat: rig.guideLineMat,
    labelKey: 'endCap',
  });

  // 5 Symmetrical Branch Tees + Risers + Brass Unions + Mini Stop Valve Handwheels
  const teeSleeveGeo = c.trackGeom(makeSocketSleeveGeometry(0.56, headerR + 0.085, headerR + 0.002));
  const branchNeckGeo = c.trackGeom(makeHollowPipeGeometry(0.44, 0.165, 0.11, 0.018, 48, 'solid'));
  const unionHexGeo = c.trackGeom(makeHexCollarGeometry(0.24, 0.11, 0.14, 0.018));
  const miniStemGeo = c.trackGeom(new THREE.CylinderGeometry(0.055, 0.055, 0.26, 24));
  const miniWheelGeo = c.trackGeom(makeHandwheelGeometry(0.68));
  const outletGeo = c.trackGeom(makeHollowPipeGeometry(0.32, 0.12, 0.075, 0.012, 40, 'thread'));

  const branchXs = [-1.6, -0.8, 0.0, 0.8, 1.6];
  branchXs.forEach((bx, idx) => {
    const saddleTee = c.enableShadows(new THREE.Mesh(teeSleeveGeo, rig.pprBodyMat));
    saddleTee.rotation.z = Math.PI / 2;
    saddleTee.position.set(bx, axisY, 0);
    c.group.add(saddleTee);

    // Branch Riser Neck
    const riser = new THREE.Group();
    riser.position.set(bx, axisY + 0.42, 0);
    const rnMesh = c.enableShadows(new THREE.Mesh(branchNeckGeo, rig.pprSocketMat));
    riser.add(rnMesh);
    c.group.add(riser);
    c.registerExplode(riser, [0, 0.32, 0], {
      stagger: [0.04 + idx * 0.04, 0.76 + idx * 0.04],
      guideMat: rig.guideLineMat,
    });

    // Brass Mini Union Nut + Connecting Valve Stem
    const bNut = new THREE.Group();
    bNut.position.set(bx, axisY + 0.70, 0);
    const bnMesh = c.enableShadows(new THREE.Mesh(unionHexGeo, rig.brassSmoothMat));
    bnMesh.rotation.x = Math.PI / 2;
    const stemMesh = c.enableShadows(new THREE.Mesh(miniStemGeo, rig.chromeMat));
    stemMesh.position.set(0, 0.12, 0);
    bNut.add(bnMesh, stemMesh);
    c.group.add(bNut);
    c.registerExplode(bNut, [0, 0.62, 0], {
      rotOffset: [0, Math.PI * 0.65, 0],
      stagger: [0.06 + idx * 0.04, 0.72 + idx * 0.04],
      guideMat: rig.guideAccentMat,
    });

    // Sculpted Mini Red Handwheel Valve Top
    const miniWheel = new THREE.Group();
    miniWheel.position.set(bx, axisY + 0.96, 0);
    const wheelRot = new THREE.Group();
    const mwMesh = c.enableShadows(new THREE.Mesh(miniWheelGeo, rig.handwheelMat));
    const mwCap = c.enableShadows(
      new THREE.Mesh(c.trackGeom(new THREE.CylinderGeometry(0.062, 0.062, 0.052, 24)), rig.chromeMat)
    );
    mwCap.position.set(0, 0.032, 0);
    wheelRot.add(mwMesh, mwCap);
    miniWheel.add(wheelRot);
    c.handwheels.push(wheelRot);
    c.group.add(miniWheel);
    c.registerExplode(miniWheel, [0, 0.92, 0], {
      rotOffset: [0, -Math.PI * 0.5, 0],
      stagger: [0.0, 0.62 + idx * 0.04],
      guideMat: rig.guideLineMat,
      labelKey: idx === 2 ? 'midWheel' : undefined,
    });

    // Forward-pointing brass outlet nipple
    const nozzle = new THREE.Group();
    nozzle.position.set(bx, axisY + 0.42, 0.24);
    const nzMesh = c.enableShadows(new THREE.Mesh(outletGeo, rig.brassMat));
    nzMesh.rotation.x = Math.PI / 2;
    nozzle.add(nzMesh);
    c.group.add(nozzle);
    c.registerExplode(nozzle, [0, 0, 0.58], {
      stagger: [0.1, 0.85],
      guideMat: rig.guideAccentMat,
      labelKey: idx === 2 ? 'midNozzle' : undefined,
    });
  });

  return {
    group: c.group,
    explodeEntries: c.explodeEntries,
    guideLines: c.guideLines,
    valveLevers: c.valveLevers,
    valveBalls: c.valveBalls,
    handwheels: c.handwheels,
    trackGeom: c.trackGeom,
    geometries: c.geometries,
    materials: c.materials,
  };
}
