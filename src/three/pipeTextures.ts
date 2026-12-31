import * as THREE from 'three';

export interface ProceduralTextureSet {
  pprPipeMap: THREE.CanvasTexture;
  uvPipeMap: THREE.CanvasTexture;
  threadBumpMap: THREE.CanvasTexture;
  brushedMetalBumpMap: THREE.CanvasTexture;
  contactShadowMap: THREE.CanvasTexture;
  stageDiscMap: THREE.CanvasTexture;
  microGrainRoughnessMap: THREE.CanvasTexture;
  dispose: () => void;
}

function makePipePrintTexture(
  baseHex: string,
  highlightHex: string,
  shadowHex: string,
  inkHex: string,
  accentHex: string,
  label: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle longitudinal extrusion sheen streaks along U (pipe axis)
  for (let i = 0; i < 64; i++) {
    const y = (i / 64) * canvas.height;
    ctx.fillStyle = i % 3 === 0 ? highlightHex : shadowHex;
    ctx.fillRect(0, y, canvas.width, i % 2 === 0 ? 4 : 3);
  }

  // Ultra-crisp dual laser-marked print bands centered at front/top (+Z/+Y) and opposite side
  const bands = [128, 384];
  for (const cy of bands) {
    // Crisp technical hairlines framing stencil band
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, cy - 26, canvas.width, 3);
    ctx.fillRect(0, cy + 23, canvas.width, 3);

    // Subtle secondary micro-rules
    ctx.fillStyle = highlightHex;
    ctx.fillRect(0, cy - 29, canvas.width, 1.5);
    ctx.fillRect(0, cy + 28, canvas.width, 1.5);

    ctx.fillStyle = inkHex;
    ctx.font = '700 26px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Repeats cleanly 3 times across pipe length with small diamond dividers
    const anchors = [341, 1024, 1707];
    for (const ax of anchors) {
      ctx.fillText(label, ax, cy);
    }

    const dividers = [682, 1365];
    for (const dx of dividers) {
      ctx.save();
      ctx.translate(dx, cy);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = inkHex;
      ctx.fillRect(-4, -4, 8, 8);
      ctx.restore();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = Math.min(8, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}

function makeThreadBumpTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Sharp asymmetric ISO metric V-thread profile along V for razor-crisp CNC grooves
  const teeth = 16;
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  for (let i = 0; i < teeth; i++) {
    const p0 = i / teeth;
    const pRoot = Math.min(1, p0 + 0.12 / teeth);
    const pPeak = Math.min(1, p0 + 0.48 / teeth);
    const pFlat = Math.min(1, p0 + 0.56 / teeth);
    const pEnd = Math.min(1, (i + 1) / teeth - 0.0005);
    grad.addColorStop(p0, '#040404');
    grad.addColorStop(pRoot, '#181818');
    grad.addColorStop(pPeak, '#ffffff');
    grad.addColorStop(pFlat, '#ededed');
    grad.addColorStop(pEnd, '#060606');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle circumferential lathe micro-tooling lines inside the threads
  for (let y = 0; y < 512; y += 3) {
    ctx.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.04)';
    ctx.fillRect(0, y, 512, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = Math.min(8, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}

function makeBrushedMetalBumpTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 512, 512);

  let seed = 4242;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Fine directional lathe-brushed lines for authentic stainless & machined brass sheen
  for (let i = 0; i < 512; i++) {
    const shade = 108 + Math.floor(rand() * 44);
    ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
    ctx.fillRect(0, i, 512, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = Math.min(8, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}

function makeMicroGrainRoughnessTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(256, 256);
  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 96 + Math.floor(rand() * 42);
    img.data[i] = v;
    img.data[i + 1] = v;
    img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = Math.min(4, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}

function makeContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(256, 256, 24, 256, 256, 245);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
  grad.addColorStop(0.38, 'rgba(0, 0, 0, 0.38)');
  grad.addColorStop(0.72, 'rgba(0, 0, 0, 0.11)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Precision dark studio CAD turntable disc with soft radial emerald glow and degree ticks. */
function makeStageDiscTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 1024;
  const c = size / 2;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, size, size);

  // Subtle emerald floor illumination pooling right beneath the hero assembly
  const glow = ctx.createRadialGradient(c, c, 20, c, c, c * 0.96);
  glow.addColorStop(0, 'rgba(16, 185, 129, 0.14)');
  glow.addColorStop(0.45, 'rgba(6, 78, 59, 0.09)');
  glow.addColorStop(0.8, 'rgba(4, 30, 22, 0.04)');
  glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, size, size);

  // Concentric hairline CAD reference rings
  const ringRadii = [c * 0.56, c * 0.76, c * 0.89, c * 0.94];
  ringRadii.forEach((r, idx) => {
    ctx.beginPath();
    ctx.arc(c, c, r, 0, Math.PI * 2);
    ctx.strokeStyle =
      idx === 3
        ? 'rgba(52, 211, 153, 0.30)'
        : idx === 2
        ? 'rgba(52, 211, 153, 0.12)'
        : 'rgba(167, 243, 208, 0.065)';
    ctx.lineWidth = idx === 3 ? 2.2 : 1.25;
    ctx.stroke();
  });

  // Fine radial protractor ticks along the outer ring (every 3° / 15° / 90°)
  for (let deg = 0; deg < 360; deg += 3) {
    const rad = (deg * Math.PI) / 180;
    const isMajor = deg % 90 === 0;
    const isMid = deg % 15 === 0;
    const rOuter = c * 0.94;
    const rInner = isMajor ? c * 0.86 : isMid ? c * 0.905 : c * 0.922;

    ctx.beginPath();
    ctx.moveTo(c + Math.cos(rad) * rInner, c + Math.sin(rad) * rInner);
    ctx.lineTo(c + Math.cos(rad) * rOuter, c + Math.sin(rad) * rOuter);
    ctx.strokeStyle = isMajor
      ? 'rgba(52, 211, 153, 0.42)'
      : isMid
      ? 'rgba(52, 211, 153, 0.22)'
      : 'rgba(167, 243, 208, 0.10)';
    ctx.lineWidth = isMajor ? 2.2 : isMid ? 1.4 : 1.0;
    ctx.stroke();
  }

  // Subtle cross-axis reference hairlines fading cleanly from inner to mid ring
  const axes = [0, Math.PI / 2];
  for (const rad of axes) {
    ctx.beginPath();
    ctx.moveTo(c + Math.cos(rad) * (c * 0.18), c + Math.sin(rad) * (c * 0.18));
    ctx.lineTo(c + Math.cos(rad) * (c * 0.84), c + Math.sin(rad) * (c * 0.84));
    ctx.strokeStyle = 'rgba(52, 211, 153, 0.08)';
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(8, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}

export function createPipeTextures(renderer: THREE.WebGLRenderer): ProceduralTextureSet {
  const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

  const pprPipeMap = makePipePrintTexture(
    '#056b3d',
    'rgba(255, 255, 255, 0.024)',
    'rgba(0, 0, 0, 0.024)',
    'rgba(236, 255, 242, 0.88)',
    'rgba(4, 34, 19, 0.48)',
    'GREEN PIPES · PN-20 · ISO 9001 · KSA',
    maxAnisotropy
  );

  const uvPipeMap = makePipePrintTexture(
    '#1b2026',
    'rgba(255, 255, 255, 0.028)',
    'rgba(0, 0, 0, 0.032)',
    'rgba(234, 244, 240, 0.78)',
    'rgba(148, 163, 158, 0.30)',
    'GREEN PIPES · UV-RESISTANT · ISO 9001',
    maxAnisotropy
  );

  const threadBumpMap = makeThreadBumpTexture(maxAnisotropy);
  const brushedMetalBumpMap = makeBrushedMetalBumpTexture(maxAnisotropy);
  const microGrainRoughnessMap = makeMicroGrainRoughnessTexture(maxAnisotropy);
  const contactShadowMap = makeContactShadowTexture();
  const stageDiscMap = makeStageDiscTexture(maxAnisotropy);

  return {
    pprPipeMap,
    uvPipeMap,
    threadBumpMap,
    brushedMetalBumpMap,
    contactShadowMap,
    stageDiscMap,
    microGrainRoughnessMap,
    dispose: () => {
      pprPipeMap.dispose();
      uvPipeMap.dispose();
      threadBumpMap.dispose();
      brushedMetalBumpMap.dispose();
      contactShadowMap.dispose();
      stageDiscMap.dispose();
      microGrainRoughnessMap.dispose();
    },
  };
}
