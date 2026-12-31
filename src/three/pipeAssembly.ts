import * as THREE from 'three';
import {
  AssemblyFinish,
  ModelId,
  clampExplodeAmount,
  computeFlowState,
  getAssemblyPalette,
  getCutawayPlaneZ,
  getModelOption,
} from './assemblyConfig';
import {
  makeHandwheelGeometry,
  makeHexCollarGeometry,
  makeHollowBallGeometry,
  makeHollowPipeGeometry,
  makeLeverGeometry,
  makeSaddleClampGeometry,
  makeSocketSleeveGeometry,
} from './geometryBuilders';
import {
  BuiltModel,
  SharedMaterialRig,
  applyExplodeAndGuides,
  buildBallValveModel,
  buildHeaderModel,
  buildStopValveModel,
  buildTeeAdapterModel,
  createModelContainer,
} from './pipeModels';
import { createPipeTextures, ProceduralTextureSet } from './pipeTextures';
import { ModelFlowRig, buildModelWaterFlow } from './waterFlow';

export interface PipeAssemblyHandle {
  group: THREE.Group;
  setModel: (id: ModelId) => void;
  setFinish: (finish: AssemblyFinish) => void;
  setExplodeTarget: (value: number) => void;
  setShowGuides: (show: boolean) => void;
  setValveOpen: (open: boolean) => void;
  setCutaway: (active: boolean) => void;
  setFlowEnabled: (enabled: boolean) => void;
  getExplodeAmount: () => number;
  getLabelAnchors: (out: Map<string, THREE.Vector3>) => void;
  update: (delta: number) => boolean;
  dispose: () => void;
}

/** 1. Flagship Dual-Run Hybrid PPR + UV Pipe & Valve Manifold Assembly */
function buildManifoldModel(rig: SharedMaterialRig): BuiltModel {
  const c = createModelContainer('greenPipesManifold');
  const MAIN_Y = 0.48;
  const FRONT_Z = 0.56;
  const BACK_Z = -0.78;
  const PIPE_OUTER_R = 0.255;
  const PIPE_INNER_R = 0.175;
  const SOCKET_OUTER_R = 0.345;
  const SOCKET_INNER_R = PIPE_OUTER_R + 0.002;

  // Grounded studio contact shadow beneath assembly
  const shadowGeo = c.trackGeom(new THREE.PlaneGeometry(10.8, 6.8));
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
  contactShadow.position.set(-0.05, 0.002, -0.05);
  c.group.add(contactShadow);

  // Precision radial CAD engineering turntable disc with degree ticks & emerald pool glow
  const stageGeo = c.trackGeom(new THREE.PlaneGeometry(6.65, 6.65));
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
  stageDisc.position.set(-0.08, 0.004, -0.05);
  c.group.add(stageDisc);

  // Grounded saddle cradles flush to y=0
  const saddleGeo = c.trackGeom(makeSaddleClampGeometry(PIPE_OUTER_R, MAIN_Y, 0.20));
  const boltGeo = c.trackGeom(new THREE.CylinderGeometry(0.032, 0.032, 0.038, 6));
  const addSaddle = (x: number, z: number) => {
    const sg = new THREE.Group();
    sg.position.set(x, 0, z);
    const body = c.enableShadows(new THREE.Mesh(saddleGeo, rig.clampMat));
    body.rotation.y = Math.PI / 2;
    sg.add(body);
    const b1 = c.enableShadows(new THREE.Mesh(boltGeo, rig.clampBoltMat));
    b1.position.set(0, 0.125, PIPE_OUTER_R + 0.115);
    const b2 = c.enableShadows(new THREE.Mesh(boltGeo, rig.clampBoltMat));
    b2.position.set(0, 0.125, -(PIPE_OUTER_R + 0.115));
    sg.add(b1, b2);
    c.group.add(sg);
  };
  addSaddle(-2.96, FRONT_Z);
  addSaddle(0.12, FRONT_Z);
  addSaddle(-1.42, BACK_Z);
  addSaddle(0.88, BACK_Z);

  // Front green PN-20 pipe run split cleanly at the coupler butt-joint seam (zero interpenetration)
  const frontStubLeft = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeHollowPipeGeometry(0.42, PIPE_OUTER_R, PIPE_INNER_R, 0.018, 48, 'solid')), rig.pprPipeMat)
  );
  frontStubLeft.rotation.z = Math.PI / 2;
  frontStubLeft.position.set(-2.90, MAIN_Y, FRONT_Z);
  c.group.add(frontStubLeft);

  const leftBore = new THREE.Mesh(
    c.trackGeom(new THREE.CylinderGeometry(PIPE_INNER_R - 0.01, PIPE_INNER_R - 0.01, 0.36, 32, 1, true)),
    rig.innerBoreMat
  );
  leftBore.rotation.z = Math.PI / 2;
  leftBore.position.set(-2.90, MAIN_Y, FRONT_Z);
  c.group.add(leftBore);

  const frontRunLeft = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeHollowPipeGeometry(0.46, PIPE_OUTER_R, PIPE_INNER_R, 0.018, 48, 'solid')), rig.pprPipeMat)
  );
  frontRunLeft.rotation.z = Math.PI / 2;
  frontRunLeft.position.set(-1.85, MAIN_Y, FRONT_Z);
  c.group.add(frontRunLeft);

  const frontRunRight = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeHollowPipeGeometry(0.50, PIPE_OUTER_R, PIPE_INNER_R, 0.018, 48, 'solid')), rig.pprPipeMat)
  );
  frontRunRight.rotation.z = Math.PI / 2;
  frontRunRight.position.set(-1.31, MAIN_Y, FRONT_Z);
  c.group.add(frontRunRight);

  // Socket Coupler (10402) centered over the butt-joint seam between frontTee (-2.06) and svL (-1.14)
  const couplerGroup = new THREE.Group();
  couplerGroup.position.set(-1.59, MAIN_Y, FRONT_Z);
  const couplerMesh = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeSocketSleeveGeometry(0.48, SOCKET_OUTER_R, SOCKET_INNER_R)), rig.pprSocketMat)
  );
  couplerMesh.rotation.z = Math.PI / 2;
  couplerGroup.add(couplerMesh);
  c.group.add(couplerGroup);
  c.registerExplode(couplerGroup, [0, 0.72, 0], {
    stagger: [0.06, 0.8],
    guideMat: rig.guideLineMat,
    labelKey: 'coupler',
  });

  // Equal Tee Bridge
  const bridgeTeeGeo = c.trackGeom(makeSocketSleeveGeometry(0.72, SOCKET_OUTER_R + 0.01, SOCKET_INNER_R));
  const frontTeeGroup = new THREE.Group();
  frontTeeGroup.position.set(-2.42, MAIN_Y, FRONT_Z);
  const fTeeBody = c.enableShadows(new THREE.Mesh(bridgeTeeGeo, rig.pprBodyMat));
  fTeeBody.rotation.z = Math.PI / 2;
  const fTeeBranch = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeSocketSleeveGeometry(0.46, SOCKET_OUTER_R - 0.01, SOCKET_INNER_R)), rig.pprSocketMat)
  );
  fTeeBranch.rotation.x = Math.PI / 2;
  fTeeBranch.position.set(0, 0, -0.24);
  frontTeeGroup.add(fTeeBody, fTeeBranch);
  c.group.add(frontTeeGroup);

  const bridgePipe = c.enableShadows(
    new THREE.Mesh(
      c.trackGeom(makeHollowPipeGeometry(FRONT_Z - BACK_Z - 0.14, PIPE_OUTER_R, PIPE_INNER_R)),
      rig.pprPipeMat
    )
  );
  bridgePipe.rotation.x = Math.PI / 2;
  bridgePipe.position.set(-2.42, MAIN_Y, (FRONT_Z + BACK_Z) / 2);
  c.group.add(bridgePipe);

  const backTeeGroup = new THREE.Group();
  backTeeGroup.position.set(-2.42, MAIN_Y, BACK_Z);
  const bTeeBody = c.enableShadows(new THREE.Mesh(bridgeTeeGeo, rig.uvFittingMat));
  bTeeBody.rotation.z = Math.PI / 2;
  const bTeeBranch = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeSocketSleeveGeometry(0.46, SOCKET_OUTER_R - 0.01, SOCKET_INNER_R)), rig.uvFittingMat)
  );
  bTeeBranch.rotation.x = Math.PI / 2;
  bTeeBranch.position.set(0, 0, 0.24);
  backTeeGroup.add(bTeeBody, bTeeBranch);
  c.group.add(backTeeGroup);

  // Stop Valve (11800) with revealed internal brass seat & disc
  const svX = -0.58;
  const svGroup = new THREE.Group();
  svGroup.position.set(svX, MAIN_Y, FRONT_Z);
  const svCore = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.SphereGeometry(0.38, 40, 28)), rig.pprBodyMat)
  );
  svCore.scale.set(1.08, 0.96, 0.98);
  const svSockGeo = c.trackGeom(makeSocketSleeveGeometry(0.38, SOCKET_OUTER_R, SOCKET_INNER_R));
  const svL = c.enableShadows(new THREE.Mesh(svSockGeo, rig.pprSocketMat));
  svL.rotation.z = Math.PI / 2;
  svL.position.set(-0.37, 0, 0);
  const svR = c.enableShadows(new THREE.Mesh(svSockGeo, rig.pprSocketMat));
  svR.rotation.z = Math.PI / 2;
  svR.position.set(0.37, 0, 0);
  const svNeck = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.CylinderGeometry(0.245, 0.285, 0.42, 40)), rig.pprBodyMat)
  );
  svNeck.position.set(0, 0.34, 0);
  const svFlange = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.CylinderGeometry(0.275, 0.275, 0.08, 40)), rig.pprSocketMat)
  );
  svFlange.position.set(0, 0.56, 0);
  svGroup.add(svCore, svL, svR, svNeck, svFlange);
  c.group.add(svGroup);

  // Internal brass seat + rubber disc seal
  const svSeatGroup = new THREE.Group();
  svSeatGroup.position.set(svX, MAIN_Y + 0.5, FRONT_Z);
  svSeatGroup.add(
    c.enableShadows(
      new THREE.Mesh(c.trackGeom(makeHollowPipeGeometry(0.11, 0.19, 0.11, 0.01)), rig.brassMat)
    )
  );
  const discRing = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.CylinderGeometry(0.145, 0.145, 0.045, 28)), rig.gasketMat)
  );
  discRing.position.set(0, 0.08, 0);
  svSeatGroup.add(discRing);
  c.group.add(svSeatGroup);
  c.registerExplode(svSeatGroup, [0, 0.22, 0], {
    stagger: [0.22, 0.88],
    guideMat: rig.guideAccentMat,
  });

  // Bonnet & Spindle
  const bonnetGroup = new THREE.Group();
  bonnetGroup.position.set(svX, MAIN_Y + 0.62, FRONT_Z);
  const packNut = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeHexCollarGeometry(0.22, 0.095, 0.14, 0.02)), rig.chromeMat)
  );
  packNut.rotation.x = Math.PI / 2;
  packNut.position.set(0, 0.05, 0);
  const cSleeve = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.CylinderGeometry(0.145, 0.16, 0.22, 36)), rig.chromeMat)
  );
  cSleeve.position.set(0, 0.22, 0);
  const glandNut = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeHexCollarGeometry(0.165, 0.068, 0.09, 0.014)), rig.chromeMat)
  );
  glandNut.rotation.x = Math.PI / 2;
  glandNut.position.set(0, 0.35, 0);
  const stem = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.CylinderGeometry(0.065, 0.065, 0.28, 28)), rig.brassSmoothMat)
  );
  stem.position.set(0, 0.44, 0);
  const ptfe = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.TorusGeometry(0.115, 0.022, 16, 32)), rig.ptfeMat)
  );
  ptfe.rotation.x = Math.PI / 2;
  bonnetGroup.add(packNut, cSleeve, glandNut, stem, ptfe);
  c.group.add(bonnetGroup);
  c.registerExplode(bonnetGroup, [0, 0.48, 0], {
    rotOffset: [0, Math.PI * 0.65, 0],
    stagger: [0.08, 0.72],
    guideMat: rig.guideLineMat,
  });

  // Handwheel
  const hwPivot = new THREE.Group();
  hwPivot.position.set(svX, MAIN_Y + 1.15, FRONT_Z);
  const hwInner = new THREE.Group();
  const hwMesh = c.enableShadows(new THREE.Mesh(c.trackGeom(makeHandwheelGeometry(1)), rig.handwheelMat));
  const hwHub = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.CylinderGeometry(0.175, 0.165, 0.068, 36)), rig.handwheelMat)
  );
  hwHub.position.set(0, -0.01, 0);
  const cap = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.CylinderGeometry(0.092, 0.092, 0.062, 32)), rig.chromeMat)
  );
  cap.position.set(0, 0.04, 0);
  const screw = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.CylinderGeometry(0.045, 0.045, 0.028, 6)), rig.brassSmoothMat)
  );
  screw.position.set(0, 0.075, 0);
  hwInner.add(hwMesh, hwHub, cap, screw);
  hwPivot.add(hwInner);
  c.handwheels.push(hwInner);
  c.group.add(hwPivot);
  c.registerExplode(hwPivot, [0, 0.80, 0], {
    rotOffset: [0, -Math.PI * 0.45, 0],
    stagger: [0.0, 0.6],
    guideMat: rig.guideLineMat,
    labelKey: 'handwheel',
  });

  // Connecting spool cleanly spanning between svR (-0.02) and ball valve body (0.50)
  const midSpool = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeHollowPipeGeometry(0.56, PIPE_OUTER_R, PIPE_INNER_R, 0.018, 48, 'solid')), rig.pprPipeMat)
  );
  midSpool.rotation.z = Math.PI / 2;
  midSpool.position.set(0.17, MAIN_Y, FRONT_Z);
  c.group.add(midSpool);

  // Union Ball Valve (11920) with hollow-port chrome sphere revealed on explode
  const bvX = 0.94;
  const bvGroup = new THREE.Group();
  bvGroup.position.set(bvX, MAIN_Y, FRONT_Z);
  const bvBody = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.SphereGeometry(0.39, 44, 30)), rig.pprBodyMat)
  );
  bvBody.scale.set(1.12, 0.98, 1.0);
  const bvNeck = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.CylinderGeometry(0.16, 0.21, 0.34, 32)), rig.pprBodyMat)
  );
  bvNeck.position.set(0, 0.33, 0);
  const bvStem = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.CylinderGeometry(0.088, 0.088, 0.22, 28)), rig.chromeMat)
  );
  bvStem.position.set(0, 0.56, 0);
  bvGroup.add(bvBody, bvNeck, bvStem);
  c.group.add(bvGroup);

  const bvBallWrap = new THREE.Group();
  bvBallWrap.position.set(bvX, MAIN_Y, FRONT_Z);
  const bvBallSpin = new THREE.Group();
  const bvBallBore = new THREE.Mesh(
    c.trackGeom(new THREE.CylinderGeometry(0.12, 0.12, 0.362, 28, 1, true)),
    rig.ballBoreMat
  );
  bvBallBore.rotation.z = Math.PI / 2;
  bvBallSpin.add(
    c.enableShadows(
      new THREE.Mesh(c.trackGeom(makeHollowBallGeometry(0.22, 0.125)), rig.chromeMat)
    ),
    bvBallBore
  );
  bvBallWrap.add(bvBallSpin);
  c.valveBalls.push(bvBallSpin);
  c.group.add(bvBallWrap);
  c.registerExplode(bvBallWrap, [0, 0.0, 0.92], {
    stagger: [0.22, 0.9],
    guideMat: rig.guideAccentMat,
    labelKey: 'ball',
  });

  // Twin Union Nuts + PTFE seals (clean axial X disassembly)
  const unionNutGeo = c.trackGeom(makeHexCollarGeometry(0.415, 0.258, 0.2, 0.024));
  const unionCollarGeo = c.trackGeom(makeSocketSleeveGeometry(0.22, SOCKET_OUTER_R - 0.015, SOCKET_INNER_R));
  const leftUnion = new THREE.Group();
  leftUnion.position.set(bvX - 0.44, MAIN_Y, FRONT_Z);
  const luNut = c.enableShadows(new THREE.Mesh(unionNutGeo, rig.chromeMat));
  luNut.rotation.y = Math.PI / 2;
  const luCollar = c.enableShadows(new THREE.Mesh(unionCollarGeo, rig.pprSocketMat));
  luCollar.rotation.z = Math.PI / 2;
  luCollar.position.set(-0.13, 0, 0);
  const luPtfe = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.TorusGeometry(0.24, 0.024, 14, 32)), rig.ptfeMat)
  );
  luPtfe.rotation.y = Math.PI / 2;
  luPtfe.position.set(0.11, 0, 0);
  leftUnion.add(luNut, luCollar, luPtfe);
  c.group.add(leftUnion);
  c.registerExplode(leftUnion, [-0.22, 0, 0], {
    rotOffset: [-Math.PI * 0.5, 0, 0],
    stagger: [0.08, 0.76],
    guideMat: rig.guideLineMat,
  });

  const rightUnion = new THREE.Group();
  rightUnion.position.set(bvX + 0.44, MAIN_Y, FRONT_Z);
  const ruNut = c.enableShadows(new THREE.Mesh(unionNutGeo, rig.chromeMat));
  ruNut.rotation.y = Math.PI / 2;
  const ruCollar = c.enableShadows(new THREE.Mesh(unionCollarGeo, rig.pprSocketMat));
  ruCollar.rotation.z = Math.PI / 2;
  ruCollar.position.set(0.13, 0, 0);
  const ruPtfe = luPtfe.clone();
  ruPtfe.position.set(-0.11, 0, 0);
  rightUnion.add(ruNut, ruCollar, ruPtfe);
  c.group.add(rightUnion);
  c.registerExplode(rightUnion, [0.28, 0, 0], {
    rotOffset: [Math.PI * 0.5, 0, 0],
    stagger: [0.08, 0.76],
    guideMat: rig.guideLineMat,
  });

  // Blue Quarter-Turn Lever
  const leverExplode = new THREE.Group();
  leverExplode.position.set(bvX, MAIN_Y + 0.65, FRONT_Z);
  const leverPivot = new THREE.Group();
  const leverMesh = c.enableShadows(new THREE.Mesh(c.trackGeom(makeLeverGeometry(1)), rig.leverMat));
  const leverScrew = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.CylinderGeometry(0.068, 0.068, 0.052, 24)), rig.chromeMat)
  );
  leverScrew.position.set(0, 0.088, 0);
  const leverStripe = new THREE.Mesh(
    c.trackGeom(new THREE.BoxGeometry(0.56, 0.012, 0.048)),
    rig.stripeMat
  );
  leverStripe.position.set(0.52, 0.09, 0);
  leverPivot.add(leverMesh, leverScrew, leverStripe);
  leverExplode.add(leverPivot);
  c.valveLevers.push(leverPivot);
  c.group.add(leverExplode);
  c.registerExplode(leverExplode, [0, 0.56, 0], {
    stagger: [0.0, 0.65],
    guideMat: rig.guideLineMat,
  });

  // Brass Hex Male Transition Adapter (flush with rightUnion at rest, zero overlap)
  const adapterGroup = new THREE.Group();
  adapterGroup.position.set(2.04, MAIN_Y, FRONT_Z);
  const adapterSpool = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeHollowPipeGeometry(0.38, PIPE_OUTER_R, PIPE_INNER_R, 0.018, 48, 'solid')), rig.pprPipeMat)
  );
  adapterSpool.rotation.z = Math.PI / 2;
  adapterSpool.position.set(-0.20, 0, 0);
  const hexCollar = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeHexCollarGeometry(0.39, 0.21, 0.28, 0.025)), rig.pprSocketMat)
  );
  hexCollar.rotation.y = Math.PI / 2;
  hexCollar.position.set(0.06, 0, 0);
  const brassSh = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeHexCollarGeometry(0.285, 0.16, 0.12, 0.016)), rig.brassSmoothMat)
  );
  brassSh.rotation.y = Math.PI / 2;
  brassSh.position.set(0.24, 0, 0);
  const brassThread = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeHollowPipeGeometry(0.42, 0.225, 0.155, 0.015, 56, 'thread')), rig.brassMat)
  );
  brassThread.rotation.z = Math.PI / 2;
  brassThread.position.set(0.46, 0, 0);
  const adapterBore = new THREE.Mesh(
    c.trackGeom(new THREE.CylinderGeometry(0.145, 0.145, 0.39, 28, 1, true)),
    rig.innerBoreMat
  );
  adapterBore.rotation.z = Math.PI / 2;
  adapterBore.position.set(0.46, 0, 0);
  const adapterGasket = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.TorusGeometry(0.23, 0.024, 14, 32)), rig.gasketMat)
  );
  adapterGasket.rotation.y = Math.PI / 2;
  adapterGasket.position.set(-0.40, 0, 0);
  adapterGroup.add(adapterSpool, hexCollar, brassSh, brassThread, adapterBore, adapterGasket);
  c.group.add(adapterGroup);
  c.registerExplode(adapterGroup, [0.88, 0.0, 0.0], {
    rotOffset: [Math.PI * 0.65, 0, 0],
    stagger: [0.06, 0.78],
    guideMat: rig.guideAccentMat,
    labelKey: 'adapter',
  });

  // Back UV pipe run anchored firmly on both rear saddle clamps
  const uvPipeGroup = new THREE.Group();
  uvPipeGroup.position.set(-0.55, MAIN_Y, BACK_Z);
  const uvMesh = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeHollowPipeGeometry(4.55, PIPE_OUTER_R, PIPE_INNER_R)), rig.uvPipeMat)
  );
  uvMesh.rotation.z = Math.PI / 2;
  const uvBore = new THREE.Mesh(
    c.trackGeom(new THREE.CylinderGeometry(PIPE_INNER_R - 0.01, PIPE_INNER_R - 0.01, 0.38, 32, 1, true)),
    rig.innerBoreMat
  );
  uvBore.rotation.z = Math.PI / 2;
  uvBore.position.set(-2.08, 0, 0);
  uvPipeGroup.add(uvMesh, uvBore);
  c.group.add(uvPipeGroup);

  // Swept 90° elbow + brass female crown sliding coaxially along +X off the UV pipe
  const elbowGroup = new THREE.Group();
  elbowGroup.position.set(1.68, MAIN_Y, BACK_Z);
  const bendRadius = 0.56;
  const elbowCurve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-0.08, 0, 0),
    new THREE.Vector3(bendRadius, 0, 0),
    new THREE.Vector3(bendRadius, bendRadius + 0.06, 0)
  );
  const elbowMesh = c.enableShadows(
    new THREE.Mesh(c.trackGeom(new THREE.TubeGeometry(elbowCurve, 36, PIPE_OUTER_R + 0.032, 32, false)), rig.uvFittingMat)
  );
  const eC1 = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeSocketSleeveGeometry(0.32, SOCKET_OUTER_R - 0.01, SOCKET_INNER_R)), rig.uvFittingMat)
  );
  eC1.rotation.z = Math.PI / 2;
  eC1.position.set(-0.08, 0, 0);
  const eC2 = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeSocketSleeveGeometry(0.32, SOCKET_OUTER_R - 0.01, SOCKET_INNER_R)), rig.uvFittingMat)
  );
  eC2.position.set(bendRadius, bendRadius + 0.06, 0);
  const brassCrown = c.enableShadows(
    new THREE.Mesh(c.trackGeom(makeHollowPipeGeometry(0.24, 0.245, 0.165, 0.016, 48, 'thread')), rig.brassMat)
  );
  brassCrown.position.set(bendRadius, bendRadius + 0.28, 0);
  const crownInner = new THREE.Mesh(
    c.trackGeom(new THREE.CylinderGeometry(0.155, 0.155, 0.22, 28, 1, true)),
    rig.innerBoreMat
  );
  crownInner.position.set(bendRadius, bendRadius + 0.28, 0);
  elbowGroup.add(elbowMesh, eC1, eC2, brassCrown, crownInner);
  c.group.add(elbowGroup);
  c.registerExplode(elbowGroup, [0.72, 0, 0], {
    stagger: [0.1, 0.84],
    guideMat: rig.guideLineMat,
    labelKey: 'elbow',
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

export function createPipeAssembly(
  renderer: THREE.WebGLRenderer,
  options?: { instantTransitions?: boolean }
): PipeAssemblyHandle {
  const instantTransitions = Boolean(options?.instantTransitions);
  const root = new THREE.Group();
  root.name = 'greenPipesRootAssembly';

  const textures: ProceduralTextureSet = createPipeTextures(renderer);
  const sharedMaterials: THREE.Material[] = [];
  const trackShared = <T extends THREE.Material>(m: T): T => {
    sharedMaterials.push(m);
    return m;
  };

  const initialPalette = getAssemblyPalette('mixed');

  const cutPlane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 2.8);

  const rig: SharedMaterialRig = {
    textures,
    pprPipeMat: trackShared(
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        map: textures.pprPipeMap,
        roughness: 0.39,
        roughnessMap: textures.microGrainRoughnessMap,
        metalness: 0.04,
        clearcoat: 0.22,
        clearcoatRoughness: 0.38,
        side: THREE.DoubleSide,
        clippingPlanes: [cutPlane],
        clipShadows: true,
      })
    ),
    pprBodyMat: trackShared(
      new THREE.MeshPhysicalMaterial({
        color: initialPalette.pprBodyHex,
        roughness: 0.32,
        roughnessMap: textures.microGrainRoughnessMap,
        metalness: 0.04,
        clearcoat: 0.26,
        clearcoatRoughness: 0.32,
        side: THREE.DoubleSide,
        clippingPlanes: [cutPlane],
        clipShadows: true,
      })
    ),
    pprSocketMat: trackShared(
      new THREE.MeshPhysicalMaterial({
        color: initialPalette.pprSocketHex,
        roughness: 0.38,
        metalness: 0.05,
        clearcoat: 0.2,
        clearcoatRoughness: 0.38,
        side: THREE.DoubleSide,
        clippingPlanes: [cutPlane],
        clipShadows: true,
      })
    ),
    uvPipeMat: trackShared(
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        map: textures.uvPipeMap,
        roughness: 0.4,
        roughnessMap: textures.microGrainRoughnessMap,
        metalness: 0.09,
        clearcoat: 0.22,
        clearcoatRoughness: 0.4,
        side: THREE.DoubleSide,
        clippingPlanes: [cutPlane],
        clipShadows: true,
      })
    ),
    uvFittingMat: trackShared(
      new THREE.MeshPhysicalMaterial({
        color: initialPalette.uvBodyHex,
        roughness: 0.36,
        metalness: 0.09,
        clearcoat: 0.28,
        clearcoatRoughness: 0.36,
        side: THREE.DoubleSide,
        clippingPlanes: [cutPlane],
        clipShadows: true,
      })
    ),
    innerBoreMat: trackShared(
      new THREE.MeshStandardMaterial({
        color: 0x040b08,
        roughness: 0.94,
        metalness: 0.0,
        side: THREE.BackSide,
        clippingPlanes: [cutPlane],
      })
    ),
    ballBoreMat: trackShared(
      new THREE.MeshStandardMaterial({
        color: 0x040b08,
        roughness: 0.94,
        metalness: 0.0,
        side: THREE.BackSide,
      })
    ),
    chromeMat: trackShared(
      new THREE.MeshPhysicalMaterial({
        color: initialPalette.chromeHex,
        metalness: 0.94,
        roughness: 0.21,
        bumpMap: textures.brushedMetalBumpMap,
        bumpScale: 0.008,
        clearcoat: 0.38,
        clearcoatRoughness: 0.14,
        anisotropy: 0.55,
        envMapIntensity: 1.05,
      })
    ),
    brassMat: trackShared(
      new THREE.MeshPhysicalMaterial({
        color: initialPalette.brassHex,
        metalness: 0.92,
        roughness: 0.28,
        bumpMap: textures.threadBumpMap,
        bumpScale: 0.075,
        anisotropy: 0.55,
        envMapIntensity: 0.92,
      })
    ),
    brassSmoothMat: trackShared(
      new THREE.MeshPhysicalMaterial({
        color: initialPalette.brassHex,
        metalness: 0.93,
        roughness: 0.23,
        bumpMap: textures.brushedMetalBumpMap,
        bumpScale: 0.009,
        anisotropy: 0.7,
        envMapIntensity: 0.96,
      })
    ),
    handwheelMat: trackShared(
      new THREE.MeshPhysicalMaterial({
        color: initialPalette.handwheelHex,
        roughness: 0.22,
        metalness: 0.06,
        clearcoat: 0.68,
        clearcoatRoughness: 0.14,
      })
    ),
    leverMat: trackShared(
      new THREE.MeshPhysicalMaterial({
        color: initialPalette.leverHex,
        roughness: 0.3,
        metalness: 0.16,
        clearcoat: 0.4,
        clearcoatRoughness: 0.26,
      })
    ),
    stripeMat: trackShared(
      new THREE.MeshStandardMaterial({
        color: 0xe2f1fb,
        roughness: 0.28,
        metalness: 0.18,
      })
    ),
    clampMat: trackShared(
      new THREE.MeshStandardMaterial({
        color: 0x161d19,
        roughness: 0.68,
        metalness: 0.32,
        side: THREE.DoubleSide,
        clippingPlanes: [cutPlane],
      })
    ),
    clampBoltMat: trackShared(
      new THREE.MeshPhysicalMaterial({
        color: initialPalette.chromeHex,
        metalness: 0.9,
        roughness: 0.24,
        clearcoat: 0.4,
        clearcoatRoughness: 0.16,
        side: THREE.DoubleSide,
        clippingPlanes: [cutPlane],
        envMapIntensity: 0.95,
      })
    ),
    gasketMat: trackShared(
      new THREE.MeshStandardMaterial({
        color: 0x121614,
        roughness: 0.88,
        metalness: 0.02,
      })
    ),
    ptfeMat: trackShared(
      new THREE.MeshStandardMaterial({
        color: 0xd9e4e0,
        roughness: 0.82,
        metalness: 0.0,
      })
    ),
    guideLineMat: trackShared(
      new THREE.LineDashedMaterial({
        color: 0x34d399,
        dashSize: 0.09,
        gapSize: 0.06,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      })
    ),
    guideAccentMat: trackShared(
      new THREE.LineDashedMaterial({
        color: 0xe5b95c,
        dashSize: 0.075,
        gapSize: 0.05,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      })
    ),
  };

  // Lazy cache for instant zero-flicker model switching + complete disposal
  const modelCache = new Map<ModelId, BuiltModel>();
  const flowCache = new Map<ModelId, ModelFlowRig>();
  const buildModel = (id: ModelId): BuiltModel => {
    switch (id) {
      case 'stop-valve':
        return buildStopValveModel(rig);
      case 'ball-valve':
        return buildBallValveModel(rig);
      case 'tee-adapter':
        return buildTeeAdapterModel(rig);
      case 'header':
        return buildHeaderModel(rig);
      case 'manifold':
      default:
        return buildManifoldModel(rig);
    }
  };

  const ensureModel = (id: ModelId): BuiltModel => {
    let built = modelCache.get(id);
    if (!built) {
      built = buildModel(id);
      const flowRig = buildModelWaterFlow(id);
      built.group.add(flowRig.group);
      flowCache.set(id, flowRig);
      built.group.visible = false;
      modelCache.set(id, built);
      root.add(built.group);
    }
    return built;
  };

  let activeModelId: ModelId = 'manifold';
  let activeModel: BuiltModel = ensureModel(activeModelId);
  let activeFlow: ModelFlowRig | undefined = flowCache.get(activeModelId);
  activeModel.group.visible = true;

  let explodeCurrent = 0;
  let explodeTarget = 0;
  let showGuides = true;
  let valveOpen = true;
  let leverAngleCurrent = 0;
  let leverAngleTarget = 0;
  let handwheelAngleCurrent = 0;
  let handwheelAngleTarget = 0;
  let cutawayActive = false;
  let cutawayCurrent = 0;
  let cutawayTarget = 0;
  let flowEnabled = true;

  const syncCutawayPlane = () => {
    const { openZ, cutZ } = getCutawayPlaneZ(activeModelId);
    cutPlane.constant = THREE.MathUtils.lerp(openZ, cutZ, cutawayCurrent);
  };

  const syncActivePose = () => {
    syncCutawayPlane();
    applyExplodeAndGuides(
      activeModel.explodeEntries,
      activeModel.guideLines,
      explodeCurrent,
      showGuides,
      rig.guideLineMat,
      rig.guideAccentMat
    );
    for (let i = 0; i < activeModel.valveLevers.length; i++) {
      activeModel.valveLevers[i].rotation.y = leverAngleCurrent;
    }
    for (let i = 0; i < activeModel.valveBalls.length; i++) {
      activeModel.valveBalls[i].rotation.y = leverAngleCurrent;
    }
    for (let i = 0; i < activeModel.handwheels.length; i++) {
      activeModel.handwheels[i].rotation.y = handwheelAngleCurrent;
    }
  };

  const setModel = (id: ModelId) => {
    if (id === activeModelId) return;
    activeModel.group.visible = false;
    activeModelId = id;
    activeModel = ensureModel(id);
    activeFlow = flowCache.get(id);
    activeModel.group.visible = true;
    syncActivePose();
  };

  const setFinish = (finish: AssemblyFinish) => {
    const palette = getAssemblyPalette(finish);
    rig.pprBodyMat.color.setHex(palette.pprBodyHex);
    rig.pprSocketMat.color.setHex(palette.pprSocketHex);
    rig.uvFittingMat.color.setHex(palette.uvBodyHex);
    rig.handwheelMat.color.setHex(palette.handwheelHex);
    rig.leverMat.color.setHex(palette.leverHex);
    rig.brassMat.color.setHex(palette.brassHex);
    rig.brassSmoothMat.color.setHex(palette.brassHex);
    rig.chromeMat.color.setHex(palette.chromeHex);
    rig.clampBoltMat.color.setHex(palette.chromeHex);

    const frontMap = finish === 'uv' ? textures.uvPipeMap : textures.pprPipeMap;
    const backMap = finish === 'standard' ? textures.pprPipeMap : textures.uvPipeMap;

    if (rig.pprPipeMat.map !== frontMap) {
      rig.pprPipeMat.map = frontMap;
      rig.pprPipeMat.roughness = finish === 'uv' ? 0.4 : 0.39;
      rig.pprPipeMat.needsUpdate = true;
    }
    if (rig.uvPipeMat.map !== backMap) {
      rig.uvPipeMat.map = backMap;
      rig.uvPipeMat.roughness = finish === 'standard' ? 0.39 : 0.4;
      rig.uvPipeMat.needsUpdate = true;
    }
  };

  const setExplodeTarget = (value: number) => {
    explodeTarget = clampExplodeAmount(value);
  };

  const setShowGuides = (show: boolean) => {
    showGuides = show;
    syncActivePose();
  };

  const setValveOpen = (open: boolean) => {
    valveOpen = open;
    leverAngleTarget = valveOpen ? 0 : Math.PI / 2;
    handwheelAngleTarget = valveOpen ? 0 : Math.PI * 1.45;
  };

  const setCutaway = (active: boolean) => {
    cutawayActive = active;
    cutawayTarget = cutawayActive ? 1 : 0;
  };

  const setFlowEnabled = (enabled: boolean) => {
    flowEnabled = enabled;
  };

  const update = (delta: number): boolean => {
    const dt = Math.min(Math.max(delta, 0.001), 0.1);
    if (instantTransitions) {
      explodeCurrent = explodeTarget;
      leverAngleCurrent = leverAngleTarget;
      handwheelAngleCurrent = handwheelAngleTarget;
      cutawayCurrent = cutawayTarget;
    } else {
      explodeCurrent = THREE.MathUtils.damp(explodeCurrent, explodeTarget, 8.2, dt);
      leverAngleCurrent = THREE.MathUtils.damp(leverAngleCurrent, leverAngleTarget, 9.0, dt);
      handwheelAngleCurrent = THREE.MathUtils.damp(
        handwheelAngleCurrent,
        handwheelAngleTarget,
        6.5,
        dt
      );
      cutawayCurrent = THREE.MathUtils.damp(cutawayCurrent, cutawayTarget, 8.5, dt);
    }

    const stillMoving =
      !instantTransitions &&
      (Math.abs(explodeCurrent - explodeTarget) > 0.0015 ||
        Math.abs(leverAngleCurrent - leverAngleTarget) > 0.002 ||
        Math.abs(handwheelAngleCurrent - handwheelAngleTarget) > 0.002 ||
        Math.abs(cutawayCurrent - cutawayTarget) > 0.0015);

    if (!stillMoving) {
      explodeCurrent = explodeTarget;
      leverAngleCurrent = leverAngleTarget;
      handwheelAngleCurrent = handwheelAngleTarget;
      cutawayCurrent = cutawayTarget;
    }

    syncActivePose();

    const modelMeta = getModelOption(activeModelId);
    const flowState = computeFlowState(flowEnabled, valveOpen, modelMeta.hasValveAction);
    if (activeFlow) {
      activeFlow.update(
        dt,
        flowState.upstreamSpeed,
        flowState.downstreamSpeed,
        flowState.upstreamOpacity,
        flowState.downstreamOpacity,
        flowState.blockedByValve,
        cutawayCurrent,
        explodeCurrent
      );
    }

    return stillMoving || flowEnabled;
  };

  // Pose immediately
  syncActivePose();
  if (activeFlow) {
    const flowState = computeFlowState(flowEnabled, valveOpen, getModelOption(activeModelId).hasValveAction);
    activeFlow.update(
      0.016,
      flowState.upstreamSpeed,
      flowState.downstreamSpeed,
      flowState.upstreamOpacity,
      flowState.downstreamOpacity,
      flowState.blockedByValve,
      cutawayCurrent,
      explodeCurrent
    );
  }

  const dispose = () => {
    flowCache.forEach((f) => {
      f.geometries.forEach((g) => g.dispose());
      f.materials.forEach((mat) => mat.dispose());
    });
    flowCache.clear();
    modelCache.forEach((m) => {
      m.geometries.forEach((g) => g.dispose());
      m.materials.forEach((mat) => mat.dispose());
    });
    modelCache.clear();
    sharedMaterials.forEach((mat) => mat.dispose());
    textures.dispose();
  };

  const getExplodeAmount = () => explodeCurrent;

  const getLabelAnchors = (out: Map<string, THREE.Vector3>) => {
    out.clear();
    activeModel.group.updateWorldMatrix(true, false);
    for (let i = 0; i < activeModel.explodeEntries.length; i++) {
      const entry = activeModel.explodeEntries[i];
      if (!entry.labelKey) continue;
      const vec = new THREE.Vector3();
      entry.object.updateWorldMatrix(true, false);
      entry.object.getWorldPosition(vec);
      out.set(entry.labelKey, vec);
    }
  };

  return {
    group: root,
    setModel,
    setFinish,
    setExplodeTarget,
    setShowGuides,
    setValveOpen,
    setCutaway,
    setFlowEnabled,
    getExplodeAmount,
    getLabelAnchors,
    update,
    dispose,
  };
}
