import * as THREE from 'three';
import { ModelId } from './assemblyConfig';

export interface FlowSegment {
  mesh: THREE.Mesh;
  material: THREE.ShaderMaterial;
  role: 'upstream' | 'downstream';
  curve: THREE.CatmullRomCurve3;
  length: number;
  tracers: THREE.Mesh[];
  tracerOffsets: number[];
  tracerSpeeds: number[];
  tracerRadialOffsets: THREE.Vector3[];
}

export interface ModelFlowRig {
  group: THREE.Group;
  segments: FlowSegment[];
  barrierRing: THREE.Mesh | null;
  geometries: THREE.BufferGeometry[];
  materials: THREE.Material[];
  update: (
    dt: number,
    upstreamSpeed: number,
    downstreamSpeed: number,
    upstreamOpacity: number,
    downstreamOpacity: number,
    blockedByValve: boolean,
    cutawayFactor: number,
    explodeFactor?: number
  ) => void;
}

const _tangent = new THREE.Vector3();
const _normal = new THREE.Vector3();
const _binormal = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);
const _fallbackUp = new THREE.Vector3(0, 0, 1);

const FLOW_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uLength;
  uniform float uBlocked;

  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying float vDist;

  void main() {
    vUv = uv;
    vDist = uv.x * uLength;

    // Physical traveling ripples along the water column (damped when blocked)
    float flowDir = mix(1.0, 0.25, uBlocked);
    float rippleA = sin(vDist * 9.5 - uTime * 7.8 * flowDir + uv.y * 6.28318);
    float rippleB = sin(vDist * 17.0 - uTime * 11.4 * flowDir - uv.y * 12.56637);
    float disp = (rippleA * 0.0055 + rippleB * 0.0028) * (1.0 - 0.3 * uBlocked);
    // Keep segment ends anchored cleanly to fittings
    float endPin = smoothstep(0.0, 0.08, uv.x) * smoothstep(1.0, 0.92, uv.x);
    vec3 displaced = position + normal * (disp * endPin);

    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vViewPos = -mvPos.xyz;
    vNormalView = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const FLOW_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uLength;
  uniform float uOpacity;
  uniform float uBlocked;
  uniform float uBoost;
  uniform float uFadeIn;
  uniform float uFadeOut;
  uniform vec3 uColorDeep;
  uniform vec3 uColorMid;
  uniform vec3 uColorBright;
  uniform vec3 uColorFoam;

  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying float vDist;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  // Smooth periodic noise around tube circumference (seam-free along vUv.y)
  float periodicStreaks(float x, float theta, float freqTheta, float speed, float stretch) {
    float flowX = (x - uTime * speed) * stretch;
    float wave = 0.5 + 0.5 * sin(flowX + sin(theta * freqTheta + uTime * 1.4) * 1.1);
    float pulse = pow(0.5 + 0.5 * sin(flowX * 0.65 - theta * freqTheta), 3.0);
    float shimmer = pow(0.5 + 0.5 * cos(flowX * 1.8 + theta * (freqTheta + 2.0) - uTime * 2.1), 6.0);
    return wave * 0.45 + pulse * 0.35 + shimmer * 0.55;
  }

  void main() {
    vec3 N = normalize(vNormalView);
    vec3 V = normalize(vViewPos);
    vec3 L = normalize(vec3(0.45, 0.85, 0.6));
    vec3 H = normalize(L + V);

    float ndotv = max(dot(N, V), 0.0);
    float fresnel = pow(1.0 - ndotv, 2.2);
    float spec = pow(max(dot(N, H), 0.0), 42.0);
    float theta = vUv.y * 6.2831853;

    // When blocked by a closed valve, fluid churns in a slow standing pressure wave
    float speedFactor = mix(1.0, 0.18, uBlocked);

    // 1. Layered parallax streamlines (world-space velocity consistent across all pipes)
    float sPrimary = periodicStreaks(vDist, theta, 2.0, 2.85 * speedFactor, 4.6);
    float sFast = periodicStreaks(vDist, theta + 1.1, 3.0, 4.4 * speedFactor, 6.2);
    float sFine = periodicStreaks(vDist, theta - 0.7, 5.0, 5.6 * speedFactor, 9.5);

    // 2. Crisp elongated glowing liquid ribbons rushing downstream
    float ribbonGridA = fract((vDist - uTime * 2.9 * speedFactor) * 1.35);
    float ribbonMaskA = smoothstep(0.0, 0.18, ribbonGridA) * smoothstep(0.82, 0.25, ribbonGridA);
    float ribbonLaneA = pow(0.5 + 0.5 * cos(theta * 3.0 + vDist * 0.9), 4.0);
    float ribbonA = ribbonMaskA * ribbonLaneA;

    float ribbonGridB = fract((vDist - uTime * 4.1 * speedFactor + 0.42) * 1.75);
    float ribbonMaskB = smoothstep(0.0, 0.14, ribbonGridB) * smoothstep(0.68, 0.2, ribbonGridB);
    float ribbonLaneB = pow(0.5 + 0.5 * sin(theta * 4.0 - vDist * 1.2), 6.0);
    float ribbonB = ribbonMaskB * ribbonLaneB;

    // 3. Clear directional V-chevron current wavefronts pointing strictly downstream (+vDist)
    float chevronPhase = fract((vDist - uTime * 2.55 * speedFactor) * 1.15 - abs(sin(theta * 0.5)) * 0.48);
    float chevronSharp = smoothstep(0.0, 0.08, chevronPhase) * smoothstep(0.32, 0.09, chevronPhase);

    // 4. Sparkling micro-bubbles drifting faster than the main current for depth parallax
    vec2 cell = vec2(floor((vDist - uTime * 3.8 * speedFactor) * 6.5), floor(vUv.y * 12.0));
    vec2 f = vec2(fract((vDist - uTime * 3.8 * speedFactor) * 6.5), fract(vUv.y * 12.0));
    float h = hash12(cell);
    float bubble = step(0.76, h) * smoothstep(0.28, 0.05, length((f - vec2(0.5, 0.3 + 0.4 * fract(h * 17.3))) * vec2(0.65, 1.4)));

    // 5. Compose rich pressurized water shading
    vec3 col = mix(uColorDeep, uColorMid, clamp(sPrimary * 0.65 + sFast * 0.35, 0.0, 1.0));
    col = mix(col, uColorBright, clamp(ribbonA * 0.8 + sFine * 0.35 + chevronSharp * 0.85, 0.0, 1.0));
    col = mix(col, uColorFoam, clamp(ribbonB * 0.85 + bubble * 0.9 + chevronSharp * 0.45 + spec * 0.9 + fresnel * 0.42, 0.0, 1.0));

    // Pressure surge tint right behind a closed valve
    if (uBlocked > 0.01) {
      float surge = 0.5 + 0.5 * sin(vDist * 14.0 + uTime * 6.0);
      float zone = smoothstep(0.45, 1.0, vUv.x);
      vec3 pressureCol = mix(vec3(0.96, 0.42, 0.18), vec3(1.0, 0.78, 0.45), surge);
      col = mix(col, pressureCol, uBlocked * (0.28 + 0.52 * zone) * (0.65 + 0.35 * surge));
    }

    // Soft end fades for exposed exterior plumes
    float fadeStart = uFadeIn > 0.0 ? smoothstep(0.0, uFadeIn, vUv.x) : 1.0;
    float fadeEnd = uFadeOut > 0.0 ? smoothstep(1.0, 1.0 - uFadeOut, vUv.x) : 1.0;
    float endFade = fadeStart * fadeEnd;

    float baseAlpha = 0.72 + 0.16 * ribbonA + 0.14 * chevronSharp + 0.18 * fresnel + 0.12 * bubble;
    float alpha = clamp(baseAlpha, 0.0, 0.96) * uOpacity * uBoost * endFade;

    gl_FragColor = vec4(col, alpha);
  }
`;

function createWaterMaterial(
  length: number,
  options?: {
    fadeIn?: number;
    fadeOut?: number;
    colorDeep?: number;
    colorMid?: number;
    colorBright?: number;
    colorFoam?: number;
  }
) {
  return new THREE.ShaderMaterial({
    vertexShader: FLOW_VERT,
    fragmentShader: FLOW_FRAG,
    transparent: true,
    depthWrite: false,
    // FrontSide avoids blurry back-wall alpha overlap so streaks & chevrons read razor-sharp
    side: THREE.FrontSide,
    uniforms: {
      uTime: { value: 0 },
      uLength: { value: Math.max(length, 0.2) },
      uOpacity: { value: 0.95 },
      uBlocked: { value: 0 },
      uBoost: { value: 1.0 },
      uFadeIn: { value: options?.fadeIn ?? 0 },
      uFadeOut: { value: options?.fadeOut ?? 0 },
      uColorDeep: { value: new THREE.Color(options?.colorDeep ?? 0x023e8a) },
      uColorMid: { value: new THREE.Color(options?.colorMid ?? 0x0096c7) },
      uColorBright: { value: new THREE.Color(options?.colorBright ?? 0x48cae4) },
      uColorFoam: { value: new THREE.Color(options?.colorFoam ?? 0xf0faff) },
    },
  });
}

function makeSegment(
  points: [number, number, number][],
  radius: number,
  role: 'upstream' | 'downstream',
  tubularSegs: number,
  tracerCount: number,
  geometries: THREE.BufferGeometry[],
  materials: THREE.Material[],
  tracerGeo: THREE.BufferGeometry,
  tracerMat: THREE.Material,
  options?: { fadeIn?: number; fadeOut?: number }
): FlowSegment {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
  const length = Math.max(curve.getLength(), 0.2);
  const tubeGeo = new THREE.TubeGeometry(curve, tubularSegs, radius, 20, false);
  geometries.push(tubeGeo);
  const mat = createWaterMaterial(length, options);
  materials.push(mat);
  const mesh = new THREE.Mesh(tubeGeo, mat);
  mesh.renderOrder = 3;

  const tracers: THREE.Mesh[] = [];
  const tracerOffsets: number[] = [];
  const tracerSpeeds: number[] = [];
  const tracerRadialOffsets: THREE.Vector3[] = [];

  // Wait: omit tracer capsules on exposed fade-out/fade-in jets so nothing pokes past the liquid fade
  const effectiveTracers = (options?.fadeIn ?? 0) > 0 || (options?.fadeOut ?? 0) > 0 ? 0 : tracerCount;
  for (let i = 0; i < effectiveTracers; i++) {
    const tMesh = new THREE.Mesh(tracerGeo, tracerMat);
    tMesh.renderOrder = 4;
    const offset = i / Math.max(1, tracerCount);
    const speedScale = 0.85 + (i % 3) * 0.22; // varied velocity for authentic parallax depth
    const radialScale = radius * (i % 2 === 0 ? 0.58 : -0.45);
    const radialAngle = i * 2.1;

    tracerOffsets.push(offset);
    tracerSpeeds.push(speedScale);
    tracerRadialOffsets.push(new THREE.Vector3(Math.cos(radialAngle) * radialScale, Math.sin(radialAngle) * radialScale, 0));

    const scaleLen = 0.85 + (i % 3) * 0.28;
    tMesh.scale.set(0.85, scaleLen, 0.85);
    tracers.push(tMesh);
  }

  return {
    mesh,
    material: mat,
    role,
    curve,
    length,
    tracers,
    tracerOffsets,
    tracerSpeeds,
    tracerRadialOffsets,
  };
}

export function buildModelWaterFlow(modelId: ModelId): ModelFlowRig {
  const group = new THREE.Group();
  group.name = `waterFlow_${modelId}`;
  const segments: FlowSegment[] = [];
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  // Elongated sleek droplet streaks aligned tangent to flow path (much clearer motion than spheres!)
  const tracerGeo = new THREE.CapsuleGeometry(0.02, 0.14, 4, 8);
  const tracerMat = new THREE.MeshBasicMaterial({
    color: 0xe6f8ff,
    transparent: true,
    opacity: 0.92,
    depthWrite: false,
  });
  geometries.push(tracerGeo);
  materials.push(tracerMat);

  let barrierRing: THREE.Mesh | null = null;
  const addBarrierRing = (x: number, y: number, z: number, radius: number) => {
    const ringGeo = new THREE.TorusGeometry(radius, 0.032, 14, 36);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xff5a36,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    geometries.push(ringGeo);
    materials.push(ringMat);
    const mesh = new THREE.Mesh(ringGeo, ringMat);
    mesh.position.set(x, y, z);
    mesh.rotation.y = Math.PI / 2;
    mesh.visible = false;
    mesh.renderOrder = 6;
    group.add(mesh);
    barrierRing = mesh;
  };

  const addSeg = (
    points: [number, number, number][],
    radius: number,
    role: 'upstream' | 'downstream',
    tubularSegs = 32,
    tracerCount = 5,
    options?: { fadeIn?: number; fadeOut?: number }
  ) => {
    const seg = makeSegment(
      points,
      radius,
      role,
      tubularSegs,
      tracerCount,
      geometries,
      materials,
      tracerGeo,
      tracerMat,
      options
    );
    segments.push(seg);
    group.add(seg.mesh);
    seg.tracers.forEach((t) => group.add(t));
  };

  if (modelId === 'manifold') {
    const y = 0.48;
    const fz = 0.56;
    const bz = -0.78;
    // Exposed inlet water stream entering front green pipe so flow reads even before cutaway
    addSeg(
      [
        [-3.44, y, fz],
        [-3.22, y, fz],
        [-3.04, y, fz],
      ],
      0.132,
      'upstream',
      16,
      0,
      { fadeIn: 0.55 }
    );
    // Front upstream supply to Stop Valve (-0.58)
    addSeg(
      [
        [-3.06, y, fz],
        [-1.85, y, fz],
        [-0.72, y, fz],
      ],
      0.132,
      'upstream',
      32,
      6
    );
    // Front mid & downstream run past Stop Valve (-0.58) & Ball Valve (+0.94)
    addSeg(
      [
        [-0.45, y, fz],
        [0.19, y, fz],
        [0.84, y, fz],
      ],
      0.132,
      'downstream',
      24,
      4
    );
    addSeg(
      [
        [1.04, y, fz],
        [1.92, y, fz],
        [2.71, y, fz],
      ],
      0.128,
      'downstream',
      28,
      5
    );
    // Exposed front outlet water jet rushing out of brass adapter (stops immediately when valve closes!)
    addSeg(
      [
        [2.68, y, fz],
        [2.9, y - 0.015, fz],
        [3.12, y - 0.055, fz],
      ],
      0.118,
      'downstream',
      18,
      0,
      { fadeOut: 0.62 }
    );
    // Cross bridge + Back UV run + 90° swept elbow exit
    addSeg(
      [
        [-2.42, y, fz],
        [-2.42, y, (fz + bz) / 2],
        [-2.42, y, bz],
      ],
      0.118,
      'upstream',
      24,
      4
    );
    addSeg(
      [
        [-2.42, y, bz],
        [-0.35, y, bz],
        [1.62, y, bz],
        [2.16, y + 0.14, bz],
        [2.24, y + 0.56, bz],
        [2.24, y + 0.96, bz],
      ],
      0.124,
      'upstream',
      44,
      8
    );
    // Subtle exposed riser plume exiting top of back UV elbow
    addSeg(
      [
        [2.24, y + 0.92, bz],
        [2.24, y + 1.18, bz],
        [2.24, y + 1.38, bz],
      ],
      0.11,
      'upstream',
      16,
      0,
      { fadeOut: 0.64 }
    );
    addBarrierRing(-0.66, y, fz, 0.175);
  } else if (modelId === 'stop-valve') {
    const y = 0.72;
    addSeg(
      [
        [-2.06, y, 0],
        [-1.82, y, 0],
        [-1.56, y, 0],
      ],
      0.148,
      'upstream',
      16,
      2,
      { fadeIn: 0.48 }
    );
    addSeg(
      [
        [-1.595, y, 0],
        [-0.95, y, 0],
        [-0.14, y, 0],
      ],
      0.15,
      'upstream',
      28,
      5
    );
    addSeg(
      [
        [0.14, y, 0],
        [0.95, y, 0],
        [1.595, y, 0],
      ],
      0.15,
      'downstream',
      28,
      5
    );
    addSeg(
      [
        [1.56, y, 0],
        [1.82, y - 0.02, 0],
        [2.08, y - 0.07, 0],
      ],
      0.142,
      'downstream',
      16,
      2,
      { fadeOut: 0.55 }
    );
    addBarrierRing(-0.1, y, 0, 0.21);
  } else if (modelId === 'ball-valve') {
    const y = 0.72;
    addSeg(
      [
        [-2.02, y, 0],
        [-1.77, y, 0],
        [-1.51, y, 0],
      ],
      0.142,
      'upstream',
      16,
      2,
      { fadeIn: 0.48 }
    );
    addSeg(
      [
        [-1.54, y, 0],
        [-0.95, y, 0],
        [-0.24, y, 0],
      ],
      0.146,
      'upstream',
      28,
      5
    );
    addSeg(
      [
        [0.24, y, 0],
        [0.95, y, 0],
        [1.54, y, 0],
      ],
      0.146,
      'downstream',
      28,
      5
    );
    addSeg(
      [
        [1.51, y, 0],
        [1.77, y - 0.02, 0],
        [2.02, y - 0.07, 0],
      ],
      0.138,
      'downstream',
      16,
      2,
      { fadeOut: 0.55 }
    );
    addBarrierRing(-0.22, y, 0, 0.195);
  } else if (modelId === 'tee-adapter') {
    const y = 0.68;
    addSeg(
      [
        [-1.92, y, 0],
        [-1.69, y, 0],
        [-1.45, y, 0],
      ],
      0.136,
      'upstream',
      14,
      2,
      { fadeIn: 0.48 }
    );
    addSeg(
      [
        [-1.48, y, 0],
        [0, y, 0],
        [1.53, y, 0],
      ],
      0.142,
      'upstream',
      34,
      6
    );
    addSeg(
      [
        [1.50, y, 0],
        [1.74, y - 0.02, 0],
        [1.98, y - 0.06, 0],
      ],
      0.132,
      'upstream',
      14,
      2,
      { fadeOut: 0.55 }
    );
    addSeg(
      [
        [0, y, 0],
        [0, y + 0.56, 0],
        [0, y + 1.14, 0],
      ],
      0.132,
      'upstream',
      22,
      4
    );
    addSeg(
      [
        [0, y + 1.10, 0],
        [0, y + 1.34, 0],
        [0, y + 1.58, 0],
      ],
      0.118,
      'upstream',
      14,
      2,
      { fadeOut: 0.58 }
    );
    addSeg(
      [
        [0, y, 0],
        [0, y, 0.34],
        [0, y, 0.78],
      ],
      0.122,
      'upstream',
      16,
      3,
      { fadeOut: 0.25 }
    );
  } else if (modelId === 'header') {
    const y = 0.62;
    addSeg(
      [
        [-3.4, y, 0],
        [-3.15, y, 0],
        [-2.92, y, 0],
      ],
      0.165,
      'upstream',
      16,
      2,
      { fadeIn: 0.48 }
    );
    addSeg(
      [
        [-2.96, y, 0],
        [-1.4, y, 0],
        [0, y, 0],
        [1.4, y, 0],
        [2.44, y, 0],
      ],
      0.172,
      'upstream',
      44,
      9
    );
    [-1.6, -0.8, 0, 0.8, 1.6].forEach((bx) => {
      addSeg(
        [
          [bx, y + 0.08, 0],
          [bx, y + 0.42, 0],
          [bx, y + 0.42, 0.66],
        ],
        0.064,
        'downstream',
        18,
        3,
        { fadeOut: 0.32 }
      );
    });
    addBarrierRing(-2.15, y, 0, 0.23);
  }

  let simTimeUp = 0;
  let simTimeDown = 0;
  let pulsePhase = 0;

  const update = (
    dt: number,
    upstreamSpeed: number,
    downstreamSpeed: number,
    upstreamOpacity: number,
    downstreamOpacity: number,
    blockedByValve: boolean,
    cutawayFactor: number,
    explodeFactor = 0
  ) => {
    simTimeUp += dt * upstreamSpeed;
    simTimeDown += dt * downstreamSpeed;
    pulsePhase += dt * 5.2;

    // Gracefully shut off water visualization as joints pull apart during exploded view
    const sealedFactor = 1 - THREE.MathUtils.smoothstep(explodeFactor, 0.04, 0.28);

    // Vivid luminous clarity at all times, boosted even higher inside cutaway cross-section
    const boost = 0.92 + cutawayFactor * 0.22;

    for (let i = 0; i < segments.length; i++) {
      const seg = segments[i];
      const isUp = seg.role === 'upstream';
      const speed = isUp ? upstreamSpeed : downstreamSpeed;
      const op = (isUp ? upstreamOpacity : downstreamOpacity) * sealedFactor;
      const isBlocked = isUp && blockedByValve;
      const worldVelocity = 1.9 * speed * (isBlocked ? 0.16 : 1.0);

      seg.mesh.visible = op > 0.02;
      seg.material.uniforms.uTime.value = isUp ? simTimeUp : simTimeDown;
      seg.material.uniforms.uOpacity.value = op;
      seg.material.uniforms.uBlocked.value = isBlocked ? 1.0 : 0.0;
      seg.material.uniforms.uBoost.value = boost;

      for (let j = 0; j < seg.tracers.length; j++) {
        const tracer = seg.tracers[j];
        const showTracer = op > 0.05 && speed > 0.01 && !isBlocked;
        tracer.visible = showTracer;
        if (showTracer) {
          const advance = (dt * worldVelocity * seg.tracerSpeeds[j]) / seg.length;
          const u = (seg.tracerOffsets[j] + advance) % 1;
          seg.tracerOffsets[j] = u;

          const pt = seg.curve.getPointAt(u);
          seg.curve.getTangentAt(u, _tangent);

          // Construct stable orthonormal frame around curve tangent for radial parallax placement
          const ref = Math.abs(_tangent.dot(_up)) < 0.9 ? _up : _fallbackUp;
          _binormal.crossVectors(_tangent, ref).normalize();
          _normal.crossVectors(_binormal, _tangent).normalize();

          const ro = seg.tracerRadialOffsets[j];
          tracer.position
            .copy(pt)
            .addScaledVector(_normal, ro.x)
            .addScaledVector(_binormal, ro.y);
          tracer.quaternion.setFromUnitVectors(_up, _tangent);

          // Softly pop scale to 0 at segment ends so streaks never abruptly vanish
          const edgeFade = Math.min(1, Math.min(u, 1 - u) * 7.0);
          const sLen = (0.85 + (j % 3) * 0.25) * edgeFade;
          tracer.scale.set(0.8 * edgeFade, Math.max(0.01, sLen), 0.8 * edgeFade);
        }
      }
    }

    if (barrierRing) {
      const showBarrier =
        blockedByValve && upstreamOpacity * sealedFactor > 0.05 && cutawayFactor > 0.15;
      barrierRing.visible = showBarrier;
      if (showBarrier) {
        const mat = barrierRing.material as THREE.MeshBasicMaterial;
        mat.opacity = (0.62 + 0.34 * Math.sin(pulsePhase)) * sealedFactor;
      }
    }
  };

  return {
    group,
    segments,
    barrierRing,
    geometries,
    materials,
    update,
  };
}
