import * as THREE from 'three';

export type PipeUvMode = 'pipe' | 'thread' | 'solid';

/**
 * Builds a clean revolved hollow/solid profile with split sharp normals per segment
 * and undistorted cylindrical UVs on the outer barrel (eliminates LatheGeometry
 * corner-normal smearing and squeezed vertex-index UV banding).
 */
function buildCreasedLathe(
  profile: Array<{ r: number; y: number }>,
  radialSegments: number,
  options?: {
    /** Index of segment [i -> i+1] representing the primary cylindrical outer barrel. */
    barrelSegIndex?: number;
    uvMode?: PipeUvMode;
    barrelLength?: number;
    barrelHalfY?: number;
    /** Cosine threshold above which adjacent segment normals blend smoothly. */
    smoothDot?: number;
  }
): THREE.BufferGeometry {
  const segCount = profile.length - 1;
  const barrelIdx = options?.barrelSegIndex ?? -1;
  const uvMode = options?.uvMode ?? 'pipe';
  const barrelLen = options?.barrelLength ?? 1;
  const barrelHalf = options?.barrelHalfY ?? barrelLen / 2;
  const smoothDot = options?.smoothDot ?? 0.92;

  // Precompute outward 2D face normals in (r, y) space for each profile segment.
  // Going +y on outer wall gives outward normal (+1, 0).
  const segNormals: Array<{ nr: number; ny: number; len: number }> = [];
  let totalLen = 0;
  for (let s = 0; s < segCount; s++) {
    const dr = profile[s + 1].r - profile[s].r;
    const dy = profile[s + 1].y - profile[s].y;
    const len = Math.hypot(dr, dy) || 1e-6;
    segNormals.push({ nr: dy / len, ny: -dr / len, len });
    totalLen += len;
  }

  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  // Build each segment as its own ring strip so sharp creases never bleed across faces.
  let vCursor = 0;
  let vertOffset = 0;

  for (let s = 0; s < segCount; s++) {
    const p0 = profile[s];
    const p1 = profile[s + 1];
    const nCur = segNormals[s];
    const nPrev = s > 0 ? segNormals[s - 1] : null;
    const nNext = s < segCount - 1 ? segNormals[s + 1] : null;

    // Blend normal only across genuinely smooth curvature (e.g. dome caps, sphere arcs).
    let n0r = nCur.nr;
    let n0y = nCur.ny;
    if (nPrev && nPrev.nr * nCur.nr + nPrev.ny * nCur.ny >= smoothDot) {
      const br = nPrev.nr + nCur.nr;
      const by = nPrev.ny + nCur.ny;
      const bl = Math.hypot(br, by) || 1;
      n0r = br / bl;
      n0y = by / bl;
    }

    let n1r = nCur.nr;
    let n1y = nCur.ny;
    if (nNext && nNext.nr * nCur.nr + nNext.ny * nCur.ny >= smoothDot) {
      const br = nNext.nr + nCur.nr;
      const by = nNext.ny + nCur.ny;
      const bl = Math.hypot(br, by) || 1;
      n1r = br / bl;
      n1y = by / bl;
    }

    const isBarrel = s === barrelIdx;
    const vStart = vCursor / totalLen;
    const vEnd = (vCursor + nCur.len) / totalLen;
    vCursor += nCur.len;

    const ringVerts = radialSegments + 1;
    for (let j = 0; j <= radialSegments; j++) {
      const frac = j / radialSegments;
      const phi = frac * Math.PI * 2;
      const sinP = Math.sin(phi);
      const cosP = Math.cos(phi);

      // Vertex 0 (p0)
      positions.push(p0.r * sinP, p0.y, p0.r * cosP);
      normals.push(n0r * sinP, n0y, n0r * cosP);

      // Vertex 1 (p1)
      positions.push(p1.r * sinP, p1.y, p1.r * cosP);
      normals.push(n1r * sinP, n1y, n1r * cosP);

      if (isBarrel && uvMode !== 'solid') {
        if (uvMode === 'pipe') {
          // Pipes rotate +PI/2 around Z so local +Y becomes -X (left) and -Y becomes +X (right).
          // Map U left->right along pipe axis, V around circumference so text reads upright on +Z/+Y.
          const u0 = (barrelHalf - p0.y) / barrelLen;
          const u1 = (barrelHalf - p1.y) / barrelLen;
          const vCirc = frac + 0.5;
          uvs.push(u0, vCirc);
          uvs.push(u1, vCirc);
        } else {
          // Threads: V spans 0..1 across full barrel length so all bump teeth stay sharp and parallel.
          const v0 = (p0.y + barrelHalf) / barrelLen;
          const v1 = (p1.y + barrelHalf) / barrelLen;
          uvs.push(frac, v0);
          uvs.push(frac, v1);
        }
      } else if (uvMode === 'pipe' || uvMode === 'solid') {
        // Non-degenerate UVs inside the clean base-color strip (never 0-derivative, never hits text band).
        uvs.push(frac, 0.02 + vStart * 0.09);
        uvs.push(frac, 0.02 + vEnd * 0.09);
      } else {
        // Sockets, caps, threads non-barrel, and hollow balls get full continuous [0..1] cylindrical UVs.
        uvs.push(frac, vStart);
        uvs.push(frac, vEnd);
      }
    }

    for (let j = 0; j < radialSegments; j++) {
      const a = vertOffset + j * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      // Outward CCW winding matching Three.js LatheGeometry convention (s upward -> outward normal)
      indices.push(a, c, b);
      indices.push(b, c, d);
    }

    vertOffset += ringVerts * 2;
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeBoundingSphere();
  return geom;
}

/** Builds a hollow cylinder/pipe centered on local Y axis with crisp beveled chamfers and clean UVs. */
export function makeHollowPipeGeometry(
  length: number,
  outerR: number,
  innerR: number,
  chamfer = 0.018,
  radialSegments = 48,
  uvMode: PipeUvMode = 'pipe'
): THREE.BufferGeometry {
  const half = length / 2;
  const ch = Math.min(chamfer, (outerR - innerR) * 0.4, length * 0.2);
  const profile = [
    { r: innerR, y: -half + ch },
    { r: innerR + ch * 0.7, y: -half },
    { r: outerR - ch, y: -half },
    { r: outerR, y: -half + ch },
    { r: outerR, y: half - ch },
    { r: outerR - ch, y: half },
    { r: innerR + ch * 0.7, y: half },
    { r: innerR, y: half - ch },
    { r: innerR, y: -half + ch },
  ];
  return buildCreasedLathe(profile, radialSegments, {
    barrelSegIndex: 3, // segment from (outerR, -half+ch) -> (outerR, half-ch)
    uvMode,
    barrelLength: Math.max(0.001, length - ch * 2),
    barrelHalfY: half - ch,
    smoothDot: 0.99,
  });
}

/** Builds a chamfered socket fusion sleeve with a raised center stop ring and crisp creases. */
export function makeSocketSleeveGeometry(
  length: number,
  outerR: number,
  innerR: number,
  radialSegments = 48
): THREE.BufferGeometry {
  const h = length / 2;
  const ringR = outerR + 0.032;
  const ringH = Math.min(0.065, h * 0.26);
  const ch = Math.min(0.022, (outerR - innerR) * 0.35, h * 0.2);
  const profile = [
    { r: innerR, y: -h + ch },
    { r: innerR + ch * 0.7, y: -h },
    { r: outerR - ch, y: -h },
    { r: outerR, y: -h + ch },
    { r: outerR, y: -ringH - 0.018 },
    { r: ringR, y: -ringH },
    { r: ringR, y: ringH },
    { r: outerR, y: ringH + 0.018 },
    { r: outerR, y: h - ch },
    { r: outerR - ch, y: h },
    { r: innerR + ch * 0.7, y: h },
    { r: innerR, y: h - ch },
    { r: innerR, y: -h + ch },
  ];
  return buildCreasedLathe(profile, radialSegments, {
    uvMode: 'thread',
    smoothDot: 0.99,
  });
}

/** Builds a domed weld end cap oriented along local Y (+Y is rounded dome). */
export function makeEndCapGeometry(
  outerR: number,
  length = 0.42,
  radialSegments = 44
): THREE.BufferGeometry {
  const profile = [
    { r: outerR * 0.74, y: 0 },
    { r: outerR, y: 0.02 },
    { r: outerR, y: length * 0.56 },
    { r: outerR * 0.88, y: length * 0.8 },
    { r: outerR * 0.58, y: length * 0.96 },
    { r: 0.004, y: length },
  ];
  return buildCreasedLathe(profile, radialSegments, {
    uvMode: 'thread',
    smoothDot: 0.72,
  });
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

/** Builds a hollow-port ball valve sphere with crisp machined port rims (bore aligned along X). */
export function makeHollowBallGeometry(outerR: number, boreR: number): THREE.BufferGeometry {
  const halfAngle = Math.asin(Math.min(0.95, boreR / outerR));
  const halfH = Math.cos(halfAngle) * outerR;
  const profile: Array<{ r: number; y: number }> = [];
  const segs = 28;
  profile.push({ r: boreR, y: -halfH });
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const phi = -Math.PI / 2 + halfAngle + t * (Math.PI - 2 * halfAngle);
    profile.push({ r: Math.cos(phi) * outerR, y: Math.sin(phi) * outerR });
  }
  profile.push({ r: boreR, y: halfH });
  profile.push({ r: boreR, y: -halfH });

  const geom = buildCreasedLathe(profile, 44, {
    uvMode: 'thread',
    smoothDot: 0.85,
  });
  geom.rotateZ(Math.PI / 2);
  geom.computeBoundingSphere();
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
