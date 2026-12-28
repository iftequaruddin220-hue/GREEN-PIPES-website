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

  // Subtle longitudinal extrusion sheen streaks
  for (let i = 0; i < 64; i++) {
    const y = (i / 64) * canvas.height;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.03)';
    ctx.fillRect(0, y, canvas.width, 4);
  }

  // Printed manufacturer stripe running down the pipe
  ctx.fillStyle = accentHex;
  ctx.fillRect(0, 224, canvas.width, 6);
  ctx.fillRect(0, 286, canvas.width, 4);

  ctx.fillStyle = inkHex;
  ctx.font = '700 26px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 38, 258);
  ctx.fillText(label, 550, 258);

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

  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  const teeth = 20;
  for (let i = 0; i <= teeth; i++) {
    const p = i / teeth;
    grad.addColorStop(Math.min(1, p), '#090909');
    if (i < teeth) {
      grad.addColorStop(Math.min(1, p + 0.45 / teeth), '#ffffff');
    }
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
    const v = 110 + Math.floor(rand() * 34);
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
    'rgba(4, 24, 14, 0.78)',
    'rgba(3, 30, 17, 0.42)',
    'GREEN PIPES · PN-20 · SASO · KSA',
    maxAnisotropy
  );

  const uvPipeMap = makePipePrintTexture(
    '#181c20',
    'rgba(220, 232, 226, 0.65)',
    'rgba(165, 180, 175, 0.24)',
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
