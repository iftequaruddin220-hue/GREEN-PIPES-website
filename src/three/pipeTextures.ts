import * as THREE from 'three';

export interface ProceduralTextureSet {
  pprPipeMap: THREE.CanvasTexture;
  uvPipeMap: THREE.CanvasTexture;
  threadBumpMap: THREE.CanvasTexture;
  contactShadowMap: THREE.CanvasTexture;
  microGrainRoughnessMap: THREE.CanvasTexture;
  dispose: () => void;
}

function makePipePrintTexture(
  baseHex: string,
  inkHex: string,
  accentHex: string,
  label: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle longitudinal extrusion sheen streaks along U (pipe axis)
  for (let i = 0; i < 48; i++) {
    const y = (i / 48) * canvas.height;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.018)' : 'rgba(0,0,0,0.022)';
    ctx.fillRect(0, y, canvas.width, 5);
  }

  // Draw markings at both top/front (+Z/+Y) and opposite side of pipe circumference
  const bands = [128, 384];
  for (const cy of bands) {
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, cy - 22, canvas.width, 3);
    ctx.fillRect(0, cy + 19, canvas.width, 3);

    ctx.fillStyle = inkHex;
    ctx.font = '700 22px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 256, cy);
    ctx.fillText(label, 768, cy);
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
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Sharp sawtooth V-thread profile along V so all 16 machined grooves read crisply
  const teeth = 16;
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  for (let i = 0; i < teeth; i++) {
    const p0 = i / teeth;
    const pPeak = Math.min(1, p0 + 0.45 / teeth);
    const pNext = Math.min(1, (i + 1) / teeth - 0.001);
    grad.addColorStop(p0, '#050505');
    grad.addColorStop(pPeak, '#ffffff');
    grad.addColorStop(pNext, '#080808');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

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
    const v = 104 + Math.floor(rand() * 34);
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

  const grad = ctx.createRadialGradient(256, 256, 30, 256, 256, 240);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.58)');
  grad.addColorStop(0.42, 'rgba(0, 0, 0, 0.30)');
  grad.addColorStop(0.75, 'rgba(0, 0, 0, 0.08)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createPipeTextures(renderer: THREE.WebGLRenderer): ProceduralTextureSet {
  const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

  const pprPipeMap = makePipePrintTexture(
    '#077040',
    'rgba(220, 252, 231, 0.72)',
    'rgba(4, 34, 19, 0.36)',
    'GREEN PIPES · PN-20 · SASO · KSA',
    maxAnisotropy
  );

  const uvPipeMap = makePipePrintTexture(
    '#181c20',
    'rgba(226, 238, 233, 0.68)',
    'rgba(148, 163, 158, 0.24)',
    'GREEN PIPES · UV-RESISTANT · SASO',
    maxAnisotropy
  );

  const threadBumpMap = makeThreadBumpTexture(maxAnisotropy);
  const microGrainRoughnessMap = makeMicroGrainRoughnessTexture(maxAnisotropy);
  const contactShadowMap = makeContactShadowTexture();

  return {
    pprPipeMap,
    uvPipeMap,
    threadBumpMap,
    contactShadowMap,
    microGrainRoughnessMap,
    dispose: () => {
      pprPipeMap.dispose();
      uvPipeMap.dispose();
      threadBumpMap.dispose();
      contactShadowMap.dispose();
      microGrainRoughnessMap.dispose();
    },
  };
}
