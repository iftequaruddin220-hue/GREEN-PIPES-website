import * as THREE from 'three';

/** Builds a hollow cylinder/pipe centered on local Y axis with beveled chamfers. */
export function makeHollowPipeGeometry(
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
export function makeSocketSleeveGeometry(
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

/** Builds a domed weld end cap oriented along local Y (+Y is rounded dome). */
export function makeEndCapGeometry(
  outerR: number,
  length = 0.42,
  radialSegments = 44
): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(outerR * 0.74, 0),
    new THREE.Vector2(outerR, 0.02),
    new THREE.Vector2(outerR, length * 0.56),
    new THREE.Vector2(outerR * 0.88, length * 0.8),
    new THREE.Vector2(outerR * 0.58, length * 0.96),
    new THREE.Vector2(0.004, length),
  ];
  const geom = new THREE.LatheGeometry(pts, radialSegments);
  geom.computeVertexNormals();
  return geom;
}

/** Builds a rounded hex nut/collar extruded along local Z with central bore. */
export function makeHexCollarGeometry(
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
export function makeHandwheelGeometry(scale = 1): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const lobes = 5;
  const steps = 120;
  for (let i = 0; i <= steps; i++) {
    const theta = (i / steps) * Math.PI * 2;
    const wave = Math.cos(theta * lobes);
    const r = (0.375 + 0.095 * wave - 0.018 * Math.cos(theta * lobes * 2)) * scale;
    const x = Math.cos(theta) * r;
    const y = Math.sin(theta) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, 0, 0.14 * scale, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: 0.082 * scale,
    bevelEnabled: true,
    bevelThickness: 0.032 * scale,
    bevelSize: 0.028 * scale,
    bevelSegments: 5,
    curveSegments: 36,
  });
  geom.center();
  geom.rotateX(Math.PI / 2);
  geom.computeVertexNormals();
  return geom;
}

/** Builds the ergonomic quarter-turn ball valve paddle lever. */
export function makeLeverGeometry(scale = 1): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-0.14 * scale, -0.11 * scale);
  shape.quadraticCurveTo(-0.18 * scale, 0, -0.14 * scale, 0.11 * scale);
  shape.lineTo(0.18 * scale, 0.125 * scale);
  shape.quadraticCurveTo(0.62 * scale, 0.115 * scale, 0.96 * scale, 0.09 * scale);
  shape.quadraticCurveTo(1.06 * scale, 0.08 * scale, 1.08 * scale, 0);
  shape.quadraticCurveTo(1.06 * scale, -0.08 * scale, 0.96 * scale, -0.09 * scale);
  shape.quadraticCurveTo(0.62 * scale, -0.115 * scale, 0.18 * scale, -0.125 * scale);
  shape.closePath();

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: 0.068 * scale,
    bevelEnabled: true,
    bevelThickness: 0.02 * scale,
    bevelSize: 0.018 * scale,
    bevelSegments: 4,
    curveSegments: 24,
  });
  geom.rotateX(Math.PI / 2);
  geom.translate(0, 0.034 * scale, 0);
  geom.computeVertexNormals();
  return geom;
}

/** Builds a clean low-profile saddle cradle supporting pipes flush to y=0. */
export function makeSaddleClampGeometry(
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

/** Builds a hollow-port ball valve sphere (smooth chrome ball with visible bore tunnel). */
export function makeHollowBallGeometry(outerR: number, boreR: number): THREE.LatheGeometry {
  // Revolve partial arc around Y so a real through-hole exists along Y, then rotate Z=PI/2 to align bore with X
  const halfAngle = Math.asin(Math.min(0.95, boreR / outerR));
  const pts: THREE.Vector2[] = [];
  const segs = 28;
  // Inner bore wall bottom->top
  const halfH = Math.cos(halfAngle) * outerR;
  pts.push(new THREE.Vector2(boreR, -halfH));
  // Outer spherical profile bottom->top
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const phi = -Math.PI / 2 + halfAngle + t * (Math.PI - 2 * halfAngle);
    pts.push(new THREE.Vector2(Math.cos(phi) * outerR, Math.sin(phi) * outerR));
  }
  pts.push(new THREE.Vector2(boreR, halfH));
  pts.push(new THREE.Vector2(boreR, -halfH));
  const geom = new THREE.LatheGeometry(pts, 44);
  geom.rotateZ(Math.PI / 2);
  geom.computeVertexNormals();
  return geom;
}

/** Builds a dynamic dashed alignment guide line between an object's rest position and exploded position. */
export function createExplodeGuideLine(
  start: THREE.Vector3,
  end: THREE.Vector3,
  material: THREE.LineDashedMaterial
): THREE.Line {
  const geom = new THREE.BufferGeometry().setFromPoints([start.clone(), end.clone()]);
  const line = new THREE.Line(geom, material);
  line.computeLineDistances();
  line.renderOrder = 2;
  return line;
}
