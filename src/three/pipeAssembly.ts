import * as THREE from 'three';
import {
  AssemblyFinish,
  clampExplodeAmount,
  computeExplodeVector,
  getAssemblyPalette,
} from './assemblyConfig';
import { createPipeTextures, ProceduralTextureSet } from './pipeTextures';

export interface PipeAssemblyHandle {
  group: THREE.Group;
  setFinish: (finish: AssemblyFinish) => void;
  setExplodeTarget: (value: number) => void;
  setValveOpen: (open: boolean) => void;
  update: (delta: number) => boolean;
  dispose: () => void;
}

interface ExplodeEntry {
  object: THREE.Object3D;
  base: [number, number, number];
  offset: [number, number, number];
}

const MAIN_Y = 0.48;
const FRONT_Z = 0.56;
const BACK_Z = -0.78;
const PIPE_OUTER_R = 0.255;
const PIPE_INNER_R = 0.175;
const SOCKET_OUTER_R = 0.345;
const SOCKET_INNER_R = 0.252;

/** Builds a hollow cylinder/pipe centered on local Y axis with beveled chamfers. */
function makeHollowPipeGeometry(
  length: number,
  outerR: number,
  innerR: number,
  chamfer = 0.018,
  radialSegments = 48
): THREE.LatheGeometry {
  const half = length / 2;
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(innerR, -half + chamfer),
    new THREE.Vector2(innerR + chamfer * 0.7, -half),
    new THREE.Vector2(outerR - chamfer, -half),
    new THREE.Vector2(outerR, -half + chamfer),
    new THREE.Vector2(outerR, half - chamfer),
    new THREE.Vector2(outerR - chamfer, half),
    new THREE.Vector2(innerR + chamfer * 0.7, half),
    new THREE.Vector2(innerR, half - chamfer),
    new THREE.Vector2(innerR, -half + chamfer),
  ];
  const geom = new THREE.LatheGeometry(pts, radialSegments);
  geom.computeVertexNormals();
  return geom;
}

/** Builds a chamfered socket fusion sleeve with a raised center stop ring. */
function makeSocketSleeveGeometry(
  length: number,
  outerR: number,
  innerR: number,
  radialSegments = 48
): THREE.LatheGeometry {
  const h = length / 2;
  const ringR = outerR + 0.032;
  const ringH = Math.min(0.065, h * 0.26);
  const ch = 0.024;
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(innerR, -h + ch),
    new THREE.Vector2(innerR + ch * 0.7, -h),
    new THREE.Vector2(outerR - ch, -h),
    new THREE.Vector2(outerR, -h + ch),
    new THREE.Vector2(outerR, -ringH - 0.018),
    new THREE.Vector2(ringR, -ringH),
    new THREE.Vector2(ringR, ringH),
    new THREE.Vector2(outerR, ringH + 0.018),
    new THREE.Vector2(outerR, h - ch),
    new THREE.Vector2(outerR - ch, h),
    new THREE.Vector2(innerR + ch * 0.7, h),
    new THREE.Vector2(innerR, h - ch),
    new THREE.Vector2(innerR, -h + ch),
  ];
  const geom = new THREE.LatheGeometry(pts, radialSegments);
  geom.computeVertexNormals();
  return geom;
}

/** Builds a rounded hex nut/collar extruded along local Z with central bore. */
function makeHexCollarGeometry(
  outerR: number,
  holeR: number,
  depth: number,
  bevelSize = 0.022
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const x = Math.cos(a) * outerR;
    const y = Math.sin(a) * outerR;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  if (holeR > 0.01) {
    const hole = new THREE.Path();
    hole.absarc(0, 0, holeR, 0, Math.PI * 2, true);
    shape.holes.push(hole);
  }

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.02, depth - bevelSize * 2),
    bevelEnabled: true,
    bevelThickness: bevelSize,
    bevelSize: bevelSize * 0.85,
    bevelSegments: 3,
    curveSegments: 32,
  });
  geom.center();
  geom.computeVertexNormals();
  return geom;
}

/** Builds the signature sculpted 5-lobe glossy red PPR stop valve handwheel. */
function makeHandwheelGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const lobes = 5;
  const steps = 120;
  for (let i = 0; i <= steps; i++) {
    const theta = (i / steps) * Math.PI * 2;
    const wave = Math.cos(theta * lobes);
    const r = 0.375 + 0.095 * wave - 0.018 * Math.cos(theta * lobes * 2);
    const x = Math.cos(theta) * r;
    const y = Math.sin(theta) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, 0, 0.14, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: 0.082,
    bevelEnabled: true,
    bevelThickness: 0.032,
    bevelSize: 0.028,
    bevelSegments: 5,
    curveSegments: 36,
  });
  geom.center();
  geom.rotateX(Math.PI / 2);
  geom.computeVertexNormals();
  return geom;
}

/** Builds the ergonomic quarter-turn ball valve paddle lever. */
function makeLeverGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  // Pivot boss at (0, 0), paddle extends along +X
  shape.moveTo(-0.14, -0.11);
  shape.quadraticCurveTo(-0.18, 0, -0.14, 0.11);
  shape.lineTo(0.18, 0.125);
  shape.quadraticCurveTo(0.62, 0.115, 0.96, 0.09);
  shape.quadraticCurveTo(1.06, 0.08, 1.08, 0);
  shape.quadraticCurveTo(1.06, -0.08, 0.96, -0.09);
  shape.quadraticCurveTo(0.62, -0.115, 0.18, -0.125);
  shape.closePath();

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: 0.068,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.018,
    bevelSegments: 4,
    curveSegments: 24,
  });
  // Keep pivot centered vertically around local origin, XZ horizontal
  geom.rotateX(Math.PI / 2);
  geom.translate(0, 0.034, 0);
  geom.computeVertexNormals();
  return geom;
}

/** Builds a clean low-profile saddle cradle supporting pipes flush to y=0. */
function makeSaddleClampGeometry(
  pipeRadius: number,
  centerHeight: number,
  width = 0.22
): THREE.ExtrudeGeometry {
  const outerW = pipeRadius + 0.16;
  const shape = new THREE.Shape();
  shape.moveTo(-outerW, 0);
  shape.lineTo(outerW, 0);
  shape.lineTo(outerW, 0.11);
  shape.lineTo(pipeRadius + 0.075, 0.11);
  shape.lineTo(pipeRadius + 0.075, centerHeight * 0.85);
  shape.absarc(0, centerHeight, pipeRadius + 0.008, -0.22, Math.PI + 0.22, true);
  shape.lineTo(-pipeRadius - 0.075, 0.11);
  shape.lineTo(-outerW, 0.11);
  shape.closePath();

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: width,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.01,
    bevelSegments: 2,
    curveSegments: 32,
  });
  geom.translate(0, 0, -width / 2);
  geom.computeVertexNormals();
  return geom;
}

export function createPipeAssembly(renderer: THREE.WebGLRenderer): PipeAssemblyHandle {
  const group = new THREE.Group();
  group.name = 'greenPipesAssembly';

  const textures: ProceduralTextureSet = createPipeTextures(renderer);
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

  const initialPalette = getAssemblyPalette('mixed');

  // --- Physically based materials with deliberate roughness/metalness contrast ---
  const pprPipeMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      map: textures.pprPipeMap,
      roughness: 0.42,
      roughnessMap: textures.microGrainRoughnessMap,
      metalness: 0.03,
      clearcoat: 0.18,
      clearcoatRoughness: 0.45,
    })
  );

  const pprBodyMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: initialPalette.pprBodyHex,
      roughness: 0.34,
      roughnessMap: textures.microGrainRoughnessMap,
      metalness: 0.03,
      clearcoat: 0.24,
      clearcoatRoughness: 0.38,
    })
  );

  const pprSocketMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: initialPalette.pprSocketHex,
      roughness: 0.38,
      metalness: 0.04,
      clearcoat: 0.2,
      clearcoatRoughness: 0.42,
    })
  );

  const uvPipeMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      map: textures.uvPipeMap,
      roughness: 0.48,
      roughnessMap: textures.microGrainRoughnessMap,
      metalness: 0.06,
      clearcoat: 0.14,
      clearcoatRoughness: 0.52,
    })
  );

  const uvFittingMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: initialPalette.uvBodyHex,
      roughness: 0.46,
      metalness: 0.06,
      clearcoat: 0.15,
      clearcoatRoughness: 0.5,
    })
  );

  const innerBoreMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x06100b,
      roughness: 0.92,
      metalness: 0.0,
      side: THREE.DoubleSide,
    })
  );

  const chromeMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: initialPalette.chromeHex,
      metalness: 0.96,
      roughness: 0.14,
      clearcoat: 0.4,
      clearcoatRoughness: 0.15,
      anisotropy: 0.5,
    })
  );

  const brassMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: initialPalette.brassHex,
      metalness: 0.92,
      roughness: 0.22,
      bumpMap: textures.threadBumpMap,
      bumpScale: 0.052,
      anisotropy: 0.5,
    })
  );

  const brassSmoothMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: initialPalette.brassHex,
      metalness: 0.93,
      roughness: 0.2,
      anisotropy: 0.65,
    })
  );

  const handwheelMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: initialPalette.handwheelHex,
      roughness: 0.19,
      metalness: 0.05,
      clearcoat: 0.92,
      clearcoatRoughness: 0.1,
    })
  );

  const leverMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: initialPalette.leverHex,
      roughness: 0.3,
      metalness: 0.12,
      clearcoat: 0.55,
      clearcoatRoughness: 0.26,
    })
  );

  const clampMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x161d19,
      roughness: 0.68,
      metalness: 0.32,
    })
  );

  const gaskMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x111513,
      roughness: 0.85,
      metalness: 0.02,
    })
  );

  const enableShadows = (mesh: THREE.Mesh) => {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  };

  const explodeEntries: ExplodeEntry[] = [];
  const registerExplode = (
    object: THREE.Object3D,
    offsetX: number,
    offsetY: number,
    offsetZ: number
  ) => {
    explodeEntries.push({
      object,
      base: [object.position.x, object.position.y, object.position.z],
      offset: [offsetX, offsetY, offsetZ],
    });
  };

  // --- Soft radial contact shadow plane grounded beneath the assembly ---
  const shadowGeo = trackGeom(new THREE.PlaneGeometry(10.5, 6.4));
  const shadowMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: textures.contactShadowMap,
      transparent: true,
      depthWrite: false,
      opacity: 0.72,
    })
  );
  const contactShadow = new THREE.Mesh(shadowGeo, shadowMat);
  contactShadow.rotation.x = -Math.PI / 2;
  contactShadow.position.set(-0.05, 0.002, -0.05);
  group.add(contactShadow);

  // Subtle emerald floor accent ring framed cleanly inside the stage
  const ringGeo = trackGeom(new THREE.RingGeometry(3.38, 3.405, 96));
  const ringMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
    })
  );
  const stageRing = new THREE.Mesh(ringGeo, ringMat);
  stageRing.rotation.x = -Math.PI / 2;
  stageRing.position.set(-0.08, 0.004, -0.05);
  group.add(stageRing);

  // --- Grounded Industrial Saddle Cradles (flush on y=0) ---
  const saddleGeo = trackGeom(makeSaddleClampGeometry(PIPE_OUTER_R, MAIN_Y, 0.24));
  const boltGeo = trackGeom(new THREE.CylinderGeometry(0.032, 0.032, 0.038, 6));
  const addSaddle = (x: number, z: number) => {
    const saddleGroup = new THREE.Group();
    saddleGroup.position.set(x, 0, z);
    const body = enableShadows(new THREE.Mesh(saddleGeo, clampMat));
    // Orient saddle perpendicular to pipe running along X
    body.rotation.y = Math.PI / 2;
    saddleGroup.add(body);
    const b1 = enableShadows(new THREE.Mesh(boltGeo, chromeMat));
    b1.position.set(0, 0.125, PIPE_OUTER_R + 0.115);
    const b2 = enableShadows(new THREE.Mesh(boltGeo, chromeMat));
    b2.position.set(0, 0.125, -(PIPE_OUTER_R + 0.115));
    saddleGroup.add(b1, b2);
    group.add(saddleGroup);
  };
  addSaddle(-1.42, FRONT_Z);
  addSaddle(0.19, FRONT_Z);
  addSaddle(-1.42, BACK_Z);
  addSaddle(0.88, BACK_Z);

  // --- 1. Main Front Green PN-20 Pipe Run (with Tee branch at x = -2.35) ---
  const leftPipeGeo = trackGeom(makeHollowPipeGeometry(2.35, PIPE_OUTER_R, PIPE_INNER_R));
  const leftPipe = enableShadows(new THREE.Mesh(leftPipeGeo, pprPipeMat));
  leftPipe.rotation.z = Math.PI / 2;
  // Rotate print toward camera (+Z / +Y)
  leftPipe.rotation.x = 0.55;
  leftPipe.position.set(-1.95, MAIN_Y, FRONT_Z);
  group.add(leftPipe);

  // Dark inner bore lining at left open end
  const boreCapGeo = trackGeom(new THREE.CylinderGeometry(PIPE_INNER_R - 0.004, PIPE_INNER_R - 0.004, 0.45, 32, 1, true));
  const leftBore = new THREE.Mesh(boreCapGeo, innerBoreMat);
  leftBore.rotation.z = Math.PI / 2;
  leftBore.position.set(-2.90, MAIN_Y, FRONT_Z);
  group.add(leftBore);

  // --- 2. Socket Coupler (SKU 10402) ---
  const couplerGroup = new THREE.Group();
  couplerGroup.position.set(-1.86, MAIN_Y, FRONT_Z);
  const couplerGeo = trackGeom(makeSocketSleeveGeometry(0.62, SOCKET_OUTER_R, SOCKET_INNER_R));
  const couplerMesh = enableShadows(new THREE.Mesh(couplerGeo, pprSocketMat));
  couplerMesh.rotation.z = Math.PI / 2;
  couplerGroup.add(couplerMesh);
  group.add(couplerGroup);
  registerExplode(couplerGroup, -0.25, 0.28, 0.34);

  // --- 3. Front-to-Back Equal Tee Manifold Bridge at x = -2.42 ---
  const bridgeTeeGeo = trackGeom(makeSocketSleeveGeometry(0.72, SOCKET_OUTER_R + 0.01, SOCKET_INNER_R));
  const frontTeeGroup = new THREE.Group();
  frontTeeGroup.position.set(-2.42, MAIN_Y, FRONT_Z);
  const fTeeBody = enableShadows(new THREE.Mesh(bridgeTeeGeo, pprBodyMat));
  fTeeBody.rotation.z = Math.PI / 2;
  frontTeeGroup.add(fTeeBody);
  const fTeeBranch = enableShadows(
    new THREE.Mesh(
      trackGeom(makeSocketSleeveGeometry(0.46, SOCKET_OUTER_R - 0.01, SOCKET_INNER_R)),
      pprSocketMat
    )
  );
  fTeeBranch.rotation.x = Math.PI / 2;
  fTeeBranch.position.set(0, 0, -0.24);
  frontTeeGroup.add(fTeeBranch);
  group.add(frontTeeGroup);

  const bridgePipeGeo = trackGeom(
    makeHollowPipeGeometry(FRONT_Z - BACK_Z - 0.14, PIPE_OUTER_R - 0.008, PIPE_INNER_R)
  );
  const bridgePipe = enableShadows(new THREE.Mesh(bridgePipeGeo, pprPipeMat));
  bridgePipe.rotation.x = Math.PI / 2;
  bridgePipe.position.set(-2.42, MAIN_Y, (FRONT_Z + BACK_Z) / 2);
  group.add(bridgePipe);

  const backTeeGroup = new THREE.Group();
  backTeeGroup.position.set(-2.42, MAIN_Y, BACK_Z);
  const bTeeBody = enableShadows(new THREE.Mesh(bridgeTeeGeo, uvFittingMat));
  bTeeBody.rotation.z = Math.PI / 2;
  backTeeGroup.add(bTeeBody);
  const bTeeBranch = enableShadows(
    new THREE.Mesh(
      trackGeom(makeSocketSleeveGeometry(0.46, SOCKET_OUTER_R - 0.01, SOCKET_INNER_R)),
      uvFittingMat
    )
  );
  bTeeBranch.rotation.x = Math.PI / 2;
  bTeeBranch.position.set(0, 0, 0.24);
  backTeeGroup.add(bTeeBranch);
  group.add(backTeeGroup);

  // --- 4. PPR Stop Valve (SKU 11800) at x = -0.58 ---
  const stopValveBaseX = -0.58;
  const stopValveGroup = new THREE.Group();
  stopValveGroup.position.set(stopValveBaseX, MAIN_Y, FRONT_Z);

  const svBodyCore = enableShadows(
    new THREE.Mesh(trackGeom(new THREE.SphereGeometry(0.38, 40, 28)), pprBodyMat)
  );
  svBodyCore.scale.set(1.08, 0.96, 0.98);
  stopValveGroup.add(svBodyCore);

  const svSocketGeo = trackGeom(makeSocketSleeveGeometry(0.38, SOCKET_OUTER_R, SOCKET_INNER_R));
  const svLeftSocket = enableShadows(new THREE.Mesh(svSocketGeo, pprSocketMat));
  svLeftSocket.rotation.z = Math.PI / 2;
  svLeftSocket.position.set(-0.37, 0, 0);
  const svRightSocket = enableShadows(new THREE.Mesh(svSocketGeo, pprSocketMat));
  svRightSocket.rotation.z = Math.PI / 2;
  svRightSocket.position.set(0.37, 0, 0);
  stopValveGroup.add(svLeftSocket, svRightSocket);

  // Vertical valve turret neck
  const svNeck = enableShadows(
    new THREE.Mesh(trackGeom(new THREE.CylinderGeometry(0.245, 0.285, 0.42, 40)), pprBodyMat)
  );
  svNeck.position.set(0, 0.34, 0);
  stopValveGroup.add(svNeck);

  const svTopFlange = enableShadows(
    new THREE.Mesh(trackGeom(new THREE.CylinderGeometry(0.275, 0.275, 0.08, 40)), pprSocketMat)
  );
  svTopFlange.position.set(0, 0.56, 0);
  stopValveGroup.add(svTopFlange);
  group.add(stopValveGroup);

  // Explodable Chrome Bonnet & Spindle Sub-assembly
  const bonnetGroup = new THREE.Group();
  bonnetGroup.position.set(stopValveBaseX, MAIN_Y + 0.62, FRONT_Z);

  const packingNut = enableShadows(
    new THREE.Mesh(trackGeom(makeHexCollarGeometry(0.22, 0.095, 0.14, 0.02)), chromeMat)
  );
  packingNut.rotation.x = Math.PI / 2;
  packingNut.position.set(0, 0.05, 0);
  bonnetGroup.add(packingNut);

  const chromeSleeve = enableShadows(
    new THREE.Mesh(trackGeom(new THREE.CylinderGeometry(0.145, 0.16, 0.22, 36)), chromeMat)
  );
  chromeSleeve.position.set(0, 0.22, 0);
  bonnetGroup.add(chromeSleeve);

  const glandNut = enableShadows(
    new THREE.Mesh(trackGeom(makeHexCollarGeometry(0.165, 0.068, 0.09, 0.014)), chromeMat)
  );
  glandNut.rotation.x = Math.PI / 2;
  glandNut.position.set(0, 0.35, 0);
  bonnetGroup.add(glandNut);

  const stemShaft = enableShadows(
    new THREE.Mesh(trackGeom(new THREE.CylinderGeometry(0.065, 0.065, 0.28, 28)), brassSmoothMat)
  );
  stemShaft.position.set(0, 0.44, 0);
  bonnetGroup.add(stemShaft);

  const stemSeal = enableShadows(
    new THREE.Mesh(trackGeom(new THREE.TorusGeometry(0.115, 0.02, 16, 32)), gaskMat)
  );
  stemSeal.rotation.x = Math.PI / 2;
  stemSeal.position.set(0, 0.0, 0);
  bonnetGroup.add(stemSeal);

  group.add(bonnetGroup);
  registerExplode(bonnetGroup, 0, 0.32, 0);

  // Explodable Signature Glossy Red 5-Lobe Handwheel
  const handwheelPivot = new THREE.Group();
  handwheelPivot.position.set(stopValveBaseX, MAIN_Y + 1.15, FRONT_Z);

  const handwheelMesh = enableShadows(
    new THREE.Mesh(trackGeom(makeHandwheelGeometry()), handwheelMat)
  );
  handwheelPivot.add(handwheelMesh);

  // Inner red hub disc + recessed ring
  const hubDisc = enableShadows(
    new THREE.Mesh(trackGeom(new THREE.CylinderGeometry(0.175, 0.165, 0.068, 36)), handwheelMat)
  );
  hubDisc.position.set(0, -0.01, 0);
  handwheelPivot.add(hubDisc);

  const centerCap = enableShadows(
    new THREE.Mesh(trackGeom(new THREE.CylinderGeometry(0.092, 0.092, 0.062, 32)), chromeMat)
  );
  centerCap.position.set(0, 0.04, 0);
  handwheelPivot.add(centerCap);

  const capScrew = enableShadows(
    new THREE.Mesh(trackGeom(new THREE.CylinderGeometry(0.045, 0.045, 0.028, 6)), brassSmoothMat)
  );
  capScrew.position.set(0, 0.075, 0);
  handwheelPivot.add(capScrew);

  group.add(handwheelPivot);
  registerExplode(handwheelPivot, 0, 0.68, 0);

  // --- 5. Connecting Pipe Spool between Stop Valve & Ball Valve ---
  const midSpool = enableShadows(
    new THREE.Mesh(
      trackGeom(makeHollowPipeGeometry(0.62, PIPE_OUTER_R, PIPE_INNER_R)),
      pprPipeMat
    )
  );
  midSpool.rotation.z = Math.PI / 2;
  midSpool.position.set(0.19, MAIN_Y, FRONT_Z);
  group.add(midSpool);

  // --- 6. Union Ball Valve (SKU 11920) at x = +0.94 ---
  const ballValveX = 0.94;
  const ballValveGroup = new THREE.Group();
  ballValveGroup.position.set(ballValveX, MAIN_Y, FRONT_Z);

  const bvBody = enableShadows(
    new THREE.Mesh(trackGeom(new THREE.SphereGeometry(0.39, 44, 30)), pprBodyMat)
  );
  bvBody.scale.set(1.12, 0.98, 1.0);
  ballValveGroup.add(bvBody);

  const bvStemBase = enableShadows(
    new THREE.Mesh(trackGeom(new THREE.CylinderGeometry(0.16, 0.21, 0.34, 32)), pprBodyMat)
  );
  bvStemBase.position.set(0, 0.33, 0);
  ballValveGroup.add(bvStemBase);

  const bvStemChrome = enableShadows(
    new THREE.Mesh(trackGeom(new THREE.CylinderGeometry(0.088, 0.088, 0.22, 28)), chromeMat)
  );
  bvStemChrome.position.set(0, 0.56, 0);
  ballValveGroup.add(bvStemChrome);
  group.add(ballValveGroup);

  // Twin explodable machined union nuts (chrome + gasket + green weld collar)
  const unionNutGeo = trackGeom(makeHexCollarGeometry(0.415, 0.258, 0.2, 0.024));
  const unionCollarGeo = trackGeom(makeSocketSleeveGeometry(0.28, SOCKET_OUTER_R - 0.015, SOCKET_INNER_R));

  const leftUnion = new THREE.Group();
  leftUnion.position.set(ballValveX - 0.42, MAIN_Y, FRONT_Z);
  const luNut = enableShadows(new THREE.Mesh(unionNutGeo, chromeMat));
  luNut.rotation.y = Math.PI / 2;
  const luCollar = enableShadows(new THREE.Mesh(unionCollarGeo, pprSocketMat));
  luCollar.rotation.z = Math.PI / 2;
  luCollar.position.set(-0.14, 0, 0);
  leftUnion.add(luNut, luCollar);
  group.add(leftUnion);
  registerExplode(leftUnion, -0.22, 0.16, 0.56);

  const rightUnion = new THREE.Group();
  rightUnion.position.set(ballValveX + 0.42, MAIN_Y, FRONT_Z);
  const ruNut = enableShadows(new THREE.Mesh(unionNutGeo, chromeMat));
  ruNut.rotation.y = Math.PI / 2;
  const ruCollar = enableShadows(new THREE.Mesh(unionCollarGeo, pprSocketMat));
  ruCollar.rotation.z = Math.PI / 2;
  ruCollar.position.set(0.14, 0, 0);
  rightUnion.add(ruNut, ruCollar);
  group.add(rightUnion);
  registerExplode(rightUnion, 0.32, 0.12, 0.35);

  // Explodable & Interactive Quarter-Turn Lever Handle
  const leverPivot = new THREE.Group();
  leverPivot.position.set(ballValveX, MAIN_Y + 0.65, FRONT_Z);

  const leverMesh = enableShadows(
    new THREE.Mesh(trackGeom(makeLeverGeometry()), leverMat)
  );
  leverPivot.add(leverMesh);

  const leverScrew = enableShadows(
    new THREE.Mesh(trackGeom(new THREE.CylinderGeometry(0.068, 0.068, 0.052, 24)), chromeMat)
  );
  leverScrew.position.set(0, 0.088, 0);
  leverPivot.add(leverScrew);

  // Subtle crisp white branding stripe inlay on blue lever top
  const stripeGeo = trackGeom(new THREE.BoxGeometry(0.56, 0.012, 0.048));
  const stripeMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xe2f1fb, roughness: 0.28, metalness: 0.18 })
  );
  const leverStripe = new THREE.Mesh(stripeGeo, stripeMat);
  leverStripe.position.set(0.52, 0.09, 0);
  leverPivot.add(leverStripe);

  group.add(leverPivot);
  registerExplode(leverPivot, 0, 0.54, 0);

  // --- 7. Hex Brass-Threaded Transition Adapter (Male) at x = +1.96 ---
  const adapterGroup = new THREE.Group();
  adapterGroup.position.set(1.92, MAIN_Y, FRONT_Z);

  const adapterSpool = enableShadows(
    new THREE.Mesh(
      trackGeom(makeHollowPipeGeometry(0.42, PIPE_OUTER_R, PIPE_INNER_R)),
      pprPipeMat
    )
  );
  adapterSpool.rotation.z = Math.PI / 2;
  adapterSpool.position.set(-0.22, 0, 0);
  adapterGroup.add(adapterSpool);

  const hexCollar = enableShadows(
    new THREE.Mesh(trackGeom(makeHexCollarGeometry(0.39, 0.21, 0.28, 0.025)), pprSocketMat)
  );
  hexCollar.rotation.y = Math.PI / 2;
  hexCollar.position.set(0.06, 0, 0);
  adapterGroup.add(hexCollar);

  const brassShoulder = enableShadows(
    new THREE.Mesh(trackGeom(makeHexCollarGeometry(0.285, 0.16, 0.12, 0.016)), brassSmoothMat)
  );
  brassShoulder.rotation.y = Math.PI / 2;
  brassShoulder.position.set(0.24, 0, 0);
  adapterGroup.add(brassShoulder);

  const brassThreadGeo = trackGeom(makeHollowPipeGeometry(0.42, 0.225, 0.155, 0.015, 56));
  const brassThreadMesh = enableShadows(new THREE.Mesh(brassThreadGeo, brassMat));
  brassThreadMesh.rotation.z = Math.PI / 2;
  brassThreadMesh.position.set(0.46, 0, 0);
  adapterGroup.add(brassThreadMesh);

  const adapterBore = new THREE.Mesh(
    trackGeom(new THREE.CylinderGeometry(0.152, 0.152, 0.45, 28, 1, true)),
    innerBoreMat
  );
  adapterBore.rotation.z = Math.PI / 2;
  adapterBore.position.set(0.45, 0, 0);
  adapterGroup.add(adapterBore);

  group.add(adapterGroup);
  registerExplode(adapterGroup, 0.62, 0.0, 0.0);

  // --- 8. Parallel Back Black UV-Resistant Pipe + 90° Swept Elbow & Brass Riser ---
  const uvPipeGroup = new THREE.Group();
  uvPipeGroup.position.set(-0.55, MAIN_Y, BACK_Z);

  const uvPipeMesh = enableShadows(
    new THREE.Mesh(
      trackGeom(makeHollowPipeGeometry(4.55, PIPE_OUTER_R, PIPE_INNER_R)),
      uvPipeMat
    )
  );
  uvPipeMesh.rotation.z = Math.PI / 2;
  uvPipeMesh.rotation.x = 0.65;
  uvPipeGroup.add(uvPipeMesh);

  const uvLeftBore = new THREE.Mesh(
    trackGeom(new THREE.CylinderGeometry(PIPE_INNER_R - 0.004, PIPE_INNER_R - 0.004, 0.42, 32, 1, true)),
    innerBoreMat
  );
  uvLeftBore.rotation.z = Math.PI / 2;
  uvLeftBore.position.set(-2.12, 0, 0);
  uvPipeGroup.add(uvLeftBore);

  group.add(uvPipeGroup);
  registerExplode(uvPipeGroup, 0, 0.08, -0.58);

  // Swept 90° Elbow + Vertical Riser + Machined Brass Female Insert
  const elbowGroup = new THREE.Group();
  elbowGroup.position.set(1.68, MAIN_Y, BACK_Z);

  const bendRadius = 0.56;
  const elbowCurve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-0.08, 0, 0),
    new THREE.Vector3(bendRadius, 0, 0),
    new THREE.Vector3(bendRadius, bendRadius + 0.06, 0)
  );
  const elbowTubeGeo = trackGeom(new THREE.TubeGeometry(elbowCurve, 36, PIPE_OUTER_R + 0.032, 32, false));
  const elbowMesh = enableShadows(new THREE.Mesh(elbowTubeGeo, uvFittingMat));
  elbowGroup.add(elbowMesh);

  const eCollar1 = enableShadows(
    new THREE.Mesh(
      trackGeom(makeSocketSleeveGeometry(0.32, SOCKET_OUTER_R - 0.01, SOCKET_INNER_R)),
      uvFittingMat
    )
  );
  eCollar1.rotation.z = Math.PI / 2;
  eCollar1.position.set(-0.08, 0, 0);
  elbowGroup.add(eCollar1);

  const eCollar2 = enableShadows(
    new THREE.Mesh(
      trackGeom(makeSocketSleeveGeometry(0.32, SOCKET_OUTER_R - 0.01, SOCKET_INNER_R)),
      uvFittingMat
    )
  );
  eCollar2.position.set(bendRadius, bendRadius + 0.06, 0);
  elbowGroup.add(eCollar2);

  // Machined brass female threaded crown atop the vertical elbow riser
  const brassCrown = enableShadows(
    new THREE.Mesh(trackGeom(makeHollowPipeGeometry(0.24, 0.245, 0.165, 0.016, 48)), brassMat)
  );
  brassCrown.position.set(bendRadius, bendRadius + 0.28, 0);
  elbowGroup.add(brassCrown);

  const crownInner = new THREE.Mesh(
    trackGeom(new THREE.CylinderGeometry(0.162, 0.162, 0.25, 28, 1, true)),
    innerBoreMat
  );
  crownInner.position.set(bendRadius, bendRadius + 0.26, 0);
  elbowGroup.add(crownInner);

  group.add(elbowGroup);
  registerExplode(elbowGroup, 0.48, 0.28, -0.42);

  // --- Animation / Interaction State ---
  let explodeCurrent = 0;
  let explodeTarget = 0;
  let valveOpen = true;
  let leverAngleCurrent = 0;
  let leverAngleTarget = 0;
  let handwheelAngleCurrent = 0;
  let handwheelAngleTarget = 0;

  const setFinish = (finish: AssemblyFinish) => {
    const palette = getAssemblyPalette(finish);
    pprBodyMat.color.setHex(palette.pprBodyHex);
    pprSocketMat.color.setHex(palette.pprSocketHex);
    uvFittingMat.color.setHex(palette.uvBodyHex);
    handwheelMat.color.setHex(palette.handwheelHex);
    leverMat.color.setHex(palette.leverHex);
    brassMat.color.setHex(palette.brassHex);
    brassSmoothMat.color.setHex(palette.brassHex);
    chromeMat.color.setHex(palette.chromeHex);

    const frontMap = finish === 'uv' ? textures.uvPipeMap : textures.pprPipeMap;
    const backMap = finish === 'standard' ? textures.pprPipeMap : textures.uvPipeMap;

    if (pprPipeMat.map !== frontMap) {
      pprPipeMat.map = frontMap;
      pprPipeMat.roughness = finish === 'uv' ? 0.48 : 0.42;
      pprPipeMat.needsUpdate = true;
    }
    if (uvPipeMat.map !== backMap) {
      uvPipeMat.map = backMap;
      uvPipeMat.roughness = finish === 'standard' ? 0.42 : 0.48;
      uvPipeMat.needsUpdate = true;
    }
  };

  const setExplodeTarget = (value: number) => {
    explodeTarget = clampExplodeAmount(value);
  };

  const setValveOpen = (open: boolean) => {
    valveOpen = open;
    leverAngleTarget = valveOpen ? 0 : Math.PI / 2;
    handwheelAngleTarget = valveOpen ? 0 : Math.PI * 1.45;
  };

  const update = (delta: number): boolean => {
    const dt = Math.min(Math.max(delta, 0.001), 0.1);
    const lambda = 7.5;

    explodeCurrent = THREE.MathUtils.damp(explodeCurrent, explodeTarget, lambda, dt);
    leverAngleCurrent = THREE.MathUtils.damp(leverAngleCurrent, leverAngleTarget, 9.0, dt);
    handwheelAngleCurrent = THREE.MathUtils.damp(
      handwheelAngleCurrent,
      handwheelAngleTarget,
      6.5,
      dt
    );

    const stillMoving =
      Math.abs(explodeCurrent - explodeTarget) > 0.0015 ||
      Math.abs(leverAngleCurrent - leverAngleTarget) > 0.002 ||
      Math.abs(handwheelAngleCurrent - handwheelAngleTarget) > 0.002;

    if (!stillMoving) {
      explodeCurrent = explodeTarget;
      leverAngleCurrent = leverAngleTarget;
      handwheelAngleCurrent = handwheelAngleTarget;
    }

    for (let i = 0; i < explodeEntries.length; i++) {
      const e = explodeEntries[i];
      const [x, y, z] = computeExplodeVector(
        e.base[0],
        e.base[1],
        e.base[2],
        e.offset[0],
        e.offset[1],
        e.offset[2],
        explodeCurrent
      );
      e.object.position.set(x, y, z);
    }

    leverPivot.rotation.y = leverAngleCurrent;
    handwheelPivot.rotation.y = handwheelAngleCurrent;

    return stillMoving;
  };

  // Ensure initial pose matches state
  update(0.016);

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    textures.dispose();
  };

  return {
    group,
    setFinish,
    setExplodeTarget,
    setValveOpen,
    update,
    dispose,
  };
}
