import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { ChevronDown, ChevronUp, Crosshair, Droplets, RotateCcw, Scissors, Tag } from 'lucide-react';
import { Language } from '../types/site';
import {
  AssemblyFinish,
  CAMERA_PRESETS,
  CameraPresetKey,
  ModelId,
  clampExplodeAmount,
  getModelCameraPreset,
  getModelOption,
} from '../three/assemblyConfig';
import {
  CalloutAccent,
  MODEL_EXPLODE_CALLOUTS,
  computeCalloutOpacity,
  projectNdcToOverlayPx,
} from '../three/explodeLabels';
import { createPipeAssembly, PipeAssemblyHandle } from '../three/pipeAssembly';
import { ModelSelectorWheel } from './ModelSelectorWheel';

interface LivePipeHero3DProps {
  lang: Language;
}

const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();
const _projVec = new THREE.Vector3();

const ACCENT_STYLES: Record<CalloutAccent, { stroke: string; dot: string; border: string; text: string }> = {
  emerald: {
    stroke: 'rgba(52, 211, 153, 0.72)',
    dot: '#34D399',
    border: 'border-[#34D399]/50',
    text: 'text-[#6EE7B7]',
  },
  amber: {
    stroke: 'rgba(229, 185, 92, 0.78)',
    dot: '#E5B95C',
    border: 'border-[#E5B95C]/55',
    text: 'text-[#F3D283]',
  },
  cyan: {
    stroke: 'rgba(34, 211, 238, 0.75)',
    dot: '#22D3EE',
    border: 'border-[#22D3EE]/50',
    text: 'text-[#67E8F9]',
  },
};

const PRESET_ORDER: CameraPresetKey[] = ['hero', 'valve', 'detail', 'top'];
const EXPLODE_STEPS = [0, 0.5, 1];

export function LivePipeHero3D({ lang }: LivePipeHero3DProps) {
  const isAr = lang === 'ar';
  const mountRef = useRef<HTMLDivElement | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const overlayLayerRef = useRef<HTMLDivElement | null>(null);
  const labelChipRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const labelLineRefs = useRef<Map<string, SVGLineElement>>(new Map());
  const labelDotRefs = useRef<Map<string, SVGCircleElement>>(new Map());
  const activeModelRef = useRef<ModelId>('manifold');
  const showLabelsRef = useRef<boolean>(true);
  const anchorMapRef = useRef<Map<string, THREE.Vector3>>(new Map());

  const [activeModel, setActiveModel] = useState<ModelId>('manifold');
  const [finish, setFinish] = useState<AssemblyFinish>('mixed');
  const [explode, setExplode] = useState<number>(0);
  const [showGuides, setShowGuides] = useState<boolean>(true);
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [valveOpen, setValveOpen] = useState<boolean>(true);
  const [cutaway, setCutaway] = useState<boolean>(false);
  const [flowEnabled, setFlowEnabled] = useState<boolean>(true);
  const [activePreset, setActivePreset] = useState<CameraPresetKey>('hero');
  const [controlsOpen, setControlsOpen] = useState<boolean>(true);
  const [webglError, setWebglError] = useState<boolean>(false);

  const sceneApiRef = useRef<{
    setModel: (id: ModelId) => void;
    setFinish: (next: AssemblyFinish) => void;
    setExplode: (next: number) => void;
    setShowGuides: (show: boolean) => void;
    setValveOpen: (open: boolean) => void;
    setCutaway: (active: boolean) => void;
    setFlowEnabled: (enabled: boolean) => void;
    goToPreset: (modelId: ModelId, preset: CameraPresetKey) => void;
    refreshLabels: () => void;
  } | null>(null);

  // Sync dynamic localized canvas aria-label with selected model and language
  useEffect(() => {
    const dom = rendererRef.current?.domElement;
    if (!dom) return;
    const option = getModelOption(activeModel);
    dom.setAttribute('role', 'img');
    dom.setAttribute(
      'aria-label',
      isAr
        ? `نموذج تفاعلي ثلاثي الأبعاد — ${option.fullLabelAr} (${option.skuCode})`
        : `Interactive 3D Green Pipes ${option.fullLabelEn} (${option.skuCode})`
    );
  }, [activeModel, isAr]);

  useEffect(() => {
    activeModelRef.current = activeModel;
    sceneApiRef.current?.refreshLabels();
  }, [activeModel]);

  useEffect(() => {
    showLabelsRef.current = showLabels;
    sceneApiRef.current?.refreshLabels();
  }, [showLabels]);

  // Keyboard shortcut H to toggle Cinema Mode (collapse/expand wheel + dock)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (event.key === 'h' || event.key === 'H') {
        setControlsOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect software WebGL strictly from renderer string
    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2') || probe.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param) || '');
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    rendererRef.current = renderer;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.98;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.localClippingEnabled = true;
    renderer.setClearColor(0x000000, 0);

    const rect = container.getBoundingClientRect();
    const width = Math.max(rect.width, 320);
    const height = Math.max(rect.height, 260);
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = 'none';
    const initialMeta = getModelOption('manifold');
    renderer.domElement.setAttribute('role', 'img');
    renderer.domElement.setAttribute(
      'aria-label',
      isAr
        ? `نموذج تفاعلي ثلاثي الأبعاد — ${initialMeta.fullLabelAr} (${initialMeta.skuCode})`
        : `Interactive 3D Green Pipes ${initialMeta.fullLabelEn} (${initialMeta.skuCode})`
    );
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // High-contrast procedural studio environment map for liquid chrome & CNC brass reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.58;
    pmremGenerator.dispose();

    const aspect = width / height;
    const computeFov = (a: number) => (a < 0.95 ? 56 : a < 1.35 ? 48 : 34);
    const camera = new THREE.PerspectiveCamera(computeFov(aspect), aspect, 0.1, 60);
    const initialPreset = getModelCameraPreset('manifold', 'hero');
    camera.position.set(...initialPreset.position);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...initialPreset.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.autoRotate = false;
    controls.minDistance = 2.6;
    controls.maxDistance = 12.5;
    controls.minPolarAngle = 0.18;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.update();

    // Sculpted cinematic studio lighting rig (crisp specular separation on polymer, chrome & brass)
    const hemiLight = new THREE.HemisphereLight(0xe4f7ef, 0x05120c, 0.54);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff5e4, 2.2);
    keyLight.position.set(5.4, 8.6, 6.2);
    keyLight.castShadow = !isSoftwareGl;
    if (!isSoftwareGl) {
      keyLight.shadow.mapSize.set(2048, 2048);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 22;
      keyLight.shadow.camera.left = -5.5;
      keyLight.shadow.camera.right = 5.5;
      keyLight.shadow.camera.top = 5.5;
      keyLight.shadow.camera.bottom = -5.5;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.025;
    }
    scene.add(keyLight);

    // Emerald silhouette rim light carving crisp dark-background separation
    const rimLight = new THREE.DirectionalLight(0x2ee59d, 1.7);
    rimLight.position.set(-5.8, 3.8, -5.0);
    scene.add(rimLight);

    // Warm golden kicker positioned rear-right to rim-sculpt brass crown & elbow crest without blasting the front stub
    const kickerLight = new THREE.DirectionalLight(0xffdaa3, 0.62);
    kickerLight.position.set(3.6, 4.2, -6.2);
    scene.add(kickerLight);

    const fillLight = new THREE.DirectionalLight(0xc2e2f2, 0.52);
    fillLight.position.set(-4.5, 2.4, 4.5);
    scene.add(fillLight);

    let softboxLeft: THREE.RectAreaLight | null = null;
    let softboxRight: THREE.RectAreaLight | null = null;
    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      softboxLeft = new THREE.RectAreaLight(0xffffff, 2.2, 6.2, 2.0);
      softboxLeft.position.set(2.4, 4.8, 3.6);
      softboxLeft.lookAt(0, 0.65, 0);
      scene.add(softboxLeft);

      softboxRight = new THREE.RectAreaLight(0xe6fff5, 1.5, 5.4, 1.8);
      softboxRight.position.set(-3.4, 4.4, -2.6);
      softboxRight.lookAt(0, 0.65, 0);
      scene.add(softboxRight);
    }

    const shadowCatcherGeo = new THREE.PlaneGeometry(18, 18);
    const shadowCatcherMat = new THREE.ShadowMaterial({ opacity: 0.34 });
    const shadowCatcher = new THREE.Mesh(shadowCatcherGeo, shadowCatcherMat);
    shadowCatcher.rotation.x = -Math.PI / 2;
    shadowCatcher.position.y = 0;
    shadowCatcher.receiveShadow = true;
    scene.add(shadowCatcher);

    const assembly: PipeAssemblyHandle = createPipeAssembly(renderer, {
      instantTransitions: isSoftwareGl,
    });
    scene.add(assembly.group);

    if (isSoftwareGl) {
      assembly.setFlowEnabled(false);
      setFlowEnabled(false);
    } else {
      renderer.compile(scene, camera);
    }

    let transitionActive = false;
    let disposed = false;
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        const now = performance.now();
        const delta = Math.min(0.1, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;

        const assemblyMoving = assembly.update(delta);

        let cameraMoving = false;
        if (transitionActive) {
          const factor = isSoftwareGl ? 1 : 1 - Math.exp(-7.5 * delta);
          camera.position.lerp(_targetPos, factor);
          controls.target.lerp(_targetLook, factor);
          if (
            camera.position.distanceTo(_targetPos) < 0.015 &&
            controls.target.distanceTo(_targetLook) < 0.015
          ) {
            camera.position.copy(_targetPos);
            controls.target.copy(_targetLook);
            transitionActive = false;
          } else {
            cameraMoving = true;
          }
        }

        const controlsMoving = controls.update();
        renderer.render(scene, camera);

        // Project 3D callout anchors directly onto overlay DOM refs (zero React re-renders per frame)
        const overlayEl = overlayLayerRef.current;
        if (overlayEl) {
          const opacity = computeCalloutOpacity(assembly.getExplodeAmount(), showLabelsRef.current);
          overlayEl.style.opacity = opacity.toFixed(3);
          overlayEl.setAttribute('data-labels-visible', opacity > 0.05 ? 'true' : 'false');
          if (opacity > 0.01) {
            const w = overlayEl.clientWidth || width;
            const h = overlayEl.clientHeight || height;
            const isNarrow = w < 640;
            const specs = MODEL_EXPLODE_CALLOUTS[activeModelRef.current];
            assembly.getLabelAnchors(anchorMapRef.current);
            for (let i = 0; i < specs.length; i++) {
              const spec = specs[i];
              const chip = labelChipRefs.current.get(spec.id);
              const line = labelLineRefs.current.get(spec.id);
              const dot = labelDotRefs.current.get(spec.id);
              const worldPos = anchorMapRef.current.get(spec.labelKey);
              if (!worldPos || (isNarrow && !spec.showOnMobile)) {
                if (chip) chip.style.visibility = 'hidden';
                if (line) line.style.visibility = 'hidden';
                if (dot) dot.style.visibility = 'hidden';
                continue;
              }
              _projVec.copy(worldPos).project(camera);
              const pt = projectNdcToOverlayPx(
                _projVec.x,
                _projVec.y,
                _projVec.z,
                w,
                h,
                isNarrow ? 22 : 96,
                isNarrow ? 28 : 40,
                isNarrow ? 24 : 74
              );
              if (!pt.visible) {
                if (chip) chip.style.visibility = 'hidden';
                if (line) line.style.visibility = 'hidden';
                if (dot) dot.style.visibility = 'hidden';
                continue;
              }
              const scale = isNarrow ? 0.68 : 1;
              const chipX = Math.max(
                isNarrow ? 12 : 96,
                Math.min(w - (isNarrow ? 12 : 96), pt.x + spec.dx * scale)
              );
              const chipY = Math.max(
                isNarrow ? 20 : 32,
                Math.min(h - (isNarrow ? 20 : 72), pt.y + spec.dy * scale)
              );
              if (dot) {
                dot.style.visibility = 'visible';
                dot.setAttribute('cx', pt.x.toFixed(1));
                dot.setAttribute('cy', pt.y.toFixed(1));
              }
              if (line) {
                line.style.visibility = 'visible';
                line.setAttribute('x1', pt.x.toFixed(1));
                line.setAttribute('y1', pt.y.toFixed(1));
                line.setAttribute('x2', chipX.toFixed(1));
                line.setAttribute('y2', chipY.toFixed(1));
              }
              if (chip) {
                chip.style.visibility = 'visible';
                const translateX =
                  spec.dx < 0 ? 'calc(-100% + 4px)' : spec.dx > 0 ? '-4px' : '-50%';
                const translateY = spec.dy < 0 ? '-100%' : '0%';
                chip.style.transform = `translate3d(${chipX.toFixed(1)}px, ${chipY.toFixed(1)}px, 0) translate(${translateX}, ${translateY})`;
              }
            }
          }
        }

        const done = () => {
          renderBusy = false;
          if (disposed) return;
          if (renderDirty || assemblyMoving || cameraMoving || controlsMoving) {
            requestRender();
          }
        };

        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    controls.addEventListener('start', () => {
      transitionActive = false;
    });
    controls.addEventListener('change', () => {
      requestRender();
    });

    sceneApiRef.current = {
      setModel: (id) => {
        assembly.setModel(id);
        requestRender();
      },
      setFinish: (next) => {
        assembly.setFinish(next);
        requestRender();
      },
      setExplode: (next) => {
        assembly.setExplodeTarget(clampExplodeAmount(next));
        requestRender();
      },
      setShowGuides: (show) => {
        assembly.setShowGuides(show);
        requestRender();
      },
      setValveOpen: (open) => {
        assembly.setValveOpen(open);
        requestRender();
      },
      setCutaway: (active) => {
        assembly.setCutaway(active);
        requestRender();
      },
      setFlowEnabled: (enabled) => {
        assembly.setFlowEnabled(enabled);
        requestRender();
      },
      goToPreset: (modelId, presetKey) => {
        const preset = getModelCameraPreset(modelId, presetKey);
        _targetPos.set(...preset.position);
        _targetLook.set(...preset.target);
        if (isSoftwareGl) {
          camera.position.copy(_targetPos);
          controls.target.copy(_targetLook);
          controls.update();
          transitionActive = false;
        } else {
          transitionActive = true;
        }
        requestRender();
      },
      refreshLabels: () => {
        requestRender();
      },
    };

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(entry.contentRect.width, 300);
      const h = Math.max(entry.contentRect.height, 240);
      const nextAspect = w / h;
      camera.aspect = nextAspect;
      camera.fov = computeFov(nextAspect);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      requestRender();
    });
    resizeObserver.observe(container);

    requestRender();

    return () => {
      disposed = true;
      sceneApiRef.current = null;
      rendererRef.current = null;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.dispose();
      assembly.dispose();
      shadowCatcherGeo.dispose();
      shadowCatcherMat.dispose();
      envTarget.dispose();
      if (softboxLeft) scene.remove(softboxLeft);
      if (softboxRight) scene.remove(softboxRight);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleModelSelect = (id: ModelId) => {
    setActiveModel(id);
    setActivePreset('hero');
    sceneApiRef.current?.setModel(id);
    sceneApiRef.current?.goToPreset(id, 'hero');
  };

  const handleFinishChange = (next: AssemblyFinish) => {
    setFinish(next);
    sceneApiRef.current?.setFinish(next);
  };

  const handleExplodeChange = (val: number) => {
    const clamped = clampExplodeAmount(val);
    setExplode(clamped);
    sceneApiRef.current?.setExplode(clamped);
  };

  const handleGuidesToggle = () => {
    const next = !showGuides;
    setShowGuides(next);
    sceneApiRef.current?.setShowGuides(next);
  };

  const handleLabelsToggle = () => {
    setShowLabels((prev) => !prev);
  };

  const handleValveToggle = () => {
    const next = !valveOpen;
    setValveOpen(next);
    sceneApiRef.current?.setValveOpen(next);
  };

  const handleCutawayToggle = () => {
    const next = !cutaway;
    setCutaway(next);
    sceneApiRef.current?.setCutaway(next);
  };

  const handleFlowToggle = () => {
    const next = !flowEnabled;
    setFlowEnabled(next);
    sceneApiRef.current?.setFlowEnabled(next);
  };

  const handlePreset = (preset: CameraPresetKey) => {
    setActivePreset(preset);
    sceneApiRef.current?.goToPreset(activeModel, preset);
  };

  const handleReset = () => {
    setFinish('mixed');
    setExplode(0);
    setShowGuides(true);
    setShowLabels(true);
    setValveOpen(true);
    setCutaway(false);
    setFlowEnabled(true);
    setActivePreset('hero');
    sceneApiRef.current?.setFinish('mixed');
    sceneApiRef.current?.setExplode(0);
    sceneApiRef.current?.setShowGuides(true);
    sceneApiRef.current?.setValveOpen(true);
    sceneApiRef.current?.setCutaway(false);
    sceneApiRef.current?.setFlowEnabled(true);
    sceneApiRef.current?.goToPreset(activeModel, 'hero');
  };

  const currentModelMeta = getModelOption(activeModel);

  const finishOptions: { id: AssemblyFinish; labelEn: string; labelAr: string; swatch: string }[] = [
    { id: 'mixed', labelEn: 'Mixed', labelAr: 'مشترك', swatch: 'bg-[#0F8A52]' },
    { id: 'standard', labelEn: 'PPR', labelAr: 'PPR قياسي', swatch: 'bg-[#10B981]' },
    { id: 'uv', labelEn: 'UV', labelAr: 'مقاوم للأشعة', swatch: 'bg-[#252B30]' },
  ];

  return (
    <div
      className="relative w-full flex flex-col items-center select-none"
      data-testid="live-3d-hero"
      data-active-model={activeModel}
      data-explode={Math.round(explode * 100)}
      data-guides={showGuides ? 'on' : 'off'}
      data-labels={showLabels ? 'on' : 'off'}
      data-valve-open={valveOpen ? 'open' : 'closed'}
      data-cutaway={cutaway ? 'on' : 'off'}
      data-flow={flowEnabled ? 'on' : 'off'}
    >
      {/* Isolated WebGL canvas mount — seamless over dark emerald hero backdrop */}
      <div className="relative w-full h-[300px] sm:h-[440px] lg:h-[500px]">
        <div
          ref={mountRef}
          className="w-full h-full cursor-grab active:cursor-grabbing"
          data-testid="live-3d-canvas-mount"
        />

        {webglError && (
          <div className="absolute inset-0 flex items-center justify-center text-sm text-white/75 px-6 text-center">
            {isAr
              ? 'تعذّر تشغيل العرض ثلاثي الأبعاد على هذا المتصفح.'
              : 'Interactive 3D view is unavailable in this browser environment.'}
          </div>
        )}

        {/* Live-projected bilingual 3D explode callout overlay (hidden at rest, zero React re-renders/frame) */}
        {!webglError && (
          <div
            ref={overlayLayerRef}
            data-testid="explode-labels-overlay"
            data-labels-visible="false"
            className="pointer-events-none absolute inset-0 overflow-hidden z-10 transition-opacity duration-200"
            style={{ opacity: 0 }}
            aria-hidden={explode <= 0.25 || !showLabels}
          >
            <svg className="absolute inset-0 w-full h-full overflow-visible">
              {MODEL_EXPLODE_CALLOUTS[activeModel].map((spec) => {
                const accent = ACCENT_STYLES[spec.accent];
                return (
                  <g key={spec.id}>
                    <line
                      ref={(el) => {
                        if (el) labelLineRefs.current.set(spec.id, el);
                        else labelLineRefs.current.delete(spec.id);
                      }}
                      stroke={accent.stroke}
                      strokeWidth="1.15"
                      strokeDasharray="3 2.5"
                      style={{ visibility: 'hidden' }}
                    />
                    <circle
                      ref={(el) => {
                        if (el) labelDotRefs.current.set(spec.id, el);
                        else labelDotRefs.current.delete(spec.id);
                      }}
                      r="3"
                      fill={accent.dot}
                      stroke="#07130E"
                      strokeWidth="1.2"
                      style={{ visibility: 'hidden' }}
                    />
                  </g>
                );
              })}
            </svg>
            {MODEL_EXPLODE_CALLOUTS[activeModel].map((spec) => {
              const accent = ACCENT_STYLES[spec.accent];
              return (
                <div
                  key={spec.id}
                  ref={(el) => {
                    if (el) labelChipRefs.current.set(spec.id, el);
                    else labelChipRefs.current.delete(spec.id);
                  }}
                  data-testid={`explode-label-${spec.labelKey}`}
                  dir={isAr ? 'rtl' : 'ltr'}
                  className={`absolute top-0 left-0 will-change-transform bg-[#06120D]/88 backdrop-blur-sm border ${accent.border} px-2 py-0.5 sm:px-2.5 sm:py-1 shadow-[0_6px_18px_rgba(0,0,0,0.45)] flex items-center gap-1.5 whitespace-nowrap`}
                  style={{ visibility: 'hidden' }}
                >
                  <span className="text-[9.5px] sm:text-[10.5px] font-semibold text-white/95 leading-none">
                    {isAr ? spec.labelAr : spec.labelEn}
                  </span>
                  {spec.skuCode && (
                    <span className={`hidden sm:inline font-mono text-[9px] font-medium leading-none ${accent.text}`}>
                      {spec.skuCode}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Top centered orbit hint + active model name (zero obstruction) */}
        {!webglError && (
          <div className="pointer-events-none absolute top-1 left-1/2 -translate-x-1/2 whitespace-nowrap flex items-center gap-2 text-[11px] font-medium text-white/55 tracking-wide">
            <span className="text-[#34D399]/90 font-semibold">
              {isAr ? currentModelMeta.fullLabelAr : currentModelMeta.fullLabelEn}
            </span>
            <span className="text-white/25" aria-hidden="true">·</span>
            <span>
              {isAr ? 'اسحب للدوران · مرّر للتكبير' : 'Drag to orbit · Scroll to zoom'}
            </span>
          </div>
        )}

        {/* Desktop Glassmorphism Dynamic Half-Wheel Arc (docked flush to start edge, clear of center 3D model) */}
        {!webglError && controlsOpen && (
          <div className="hidden lg:block absolute top-1/2 -translate-y-1/2 start-0 z-20">
            <ModelSelectorWheel
              lang={lang}
              activeModel={activeModel}
              onSelectModel={handleModelSelect}
              variant="vertical"
            />
          </div>
        )}
      </div>

      {/* Mobile / Tablet Bottom-Arc Glassmorphism Half-Wheel (flows cleanly below canvas, zero overlap) */}
      {!webglError && controlsOpen && (
        <div className="lg:hidden mt-1 mb-2">
          <ModelSelectorWheel
            lang={lang}
            activeModel={activeModel}
            onSelectModel={handleModelSelect}
            variant="horizontal"
          />
        </div>
      )}

      {/* Unified Collapsible Bottom Control Dock */}
      {!webglError && (
        <div
          className="relative sm:absolute sm:bottom-2 sm:left-1/2 sm:-translate-x-1/2 mt-1 sm:mt-0 z-20 flex flex-col items-center max-w-[96vw]"
          dir={isAr ? 'rtl' : 'ltr'}
        >
          <button
            type="button"
            onClick={() => setControlsOpen((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-medium text-white/80 hover:text-white bg-[#0B1410]/94 border border-white/15 transition-colors mb-1.5 cursor-pointer"
            data-testid="dock-toggle"
            aria-expanded={controlsOpen}
          >
            {controlsOpen ? (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                <span>{isAr ? 'إخفاء التحكم' : 'Hide Controls'}</span>
              </>
            ) : (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                <span>{isAr ? 'إظهار التحكم' : 'Show Controls'}</span>
              </>
            )}
          </button>

          {controlsOpen && (
            <div
              className="flex flex-wrap lg:flex-nowrap items-center justify-center gap-x-3 gap-y-2 px-3 sm:px-4 py-2 bg-[#0B1410]/95 border border-white/15 shadow-[0_14px_34px_rgba(0,0,0,0.45)] text-xs text-white/85 whitespace-nowrap"
              data-testid="live-3d-dock"
            >
              {/* Material Finish */}
              <div className="flex items-center gap-1" role="group" aria-label={isAr ? 'التشطيب' : 'Finish'}>
                {finishOptions.map((opt) => {
                  const active = finish === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleFinishChange(opt.id)}
                      data-testid={`finish-${opt.id}`}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#10B981]/20 border-[#34D399] text-white'
                          : 'bg-transparent border-white/12 text-white/65 hover:text-white hover:border-white/30'
                      }`}
                    >
                      <span className={`w-2 h-2 ${opt.swatch} border border-white/30`} />
                      <span>{isAr ? opt.labelAr : opt.labelEn}</span>
                    </button>
                  );
                })}
              </div>

              <span className="hidden lg:inline-block w-px h-4 bg-white/15" aria-hidden="true" />

              {/* Enhanced Exploded View Controls: slider + quick step detents + dashed guide toggle */}
              <div className="flex items-center gap-2">
                <label className="flex items-center gap-1.5 text-[11px] font-medium text-white/75 whitespace-nowrap">
                  <span>{isAr ? 'تفكيك' : 'Explode'}</span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={Math.round(explode * 100)}
                    onChange={(e) => handleExplodeChange(Number(e.target.value) / 100)}
                    className="w-20 sm:w-22 accent-[#10B981] cursor-pointer"
                    data-testid="explode-slider"
                  />
                  <span className="w-8 text-end font-mono text-[10px] text-[#34D399] tabular-nums">
                    {Math.round(explode * 100)}%
                  </span>
                </label>

                <div
                  className="hidden sm:flex items-center gap-0.5"
                  role="group"
                  aria-label={isAr ? 'مراحل التفكيك' : 'Explode steps'}
                >
                  {EXPLODE_STEPS.map((step) => {
                    const pct = Math.round(step * 100);
                    const active = Math.abs(explode - step) < 0.03;
                    return (
                      <button
                        key={pct}
                        type="button"
                        onClick={() => handleExplodeChange(step)}
                        data-testid={`explode-step-${pct}`}
                        aria-pressed={active}
                        className={`px-1.5 py-0.5 text-[10px] font-mono border transition-colors cursor-pointer ${
                          active
                            ? 'border-[#34D399] text-[#34D399] bg-[#10B981]/15'
                            : 'border-white/12 text-white/50 hover:text-white hover:border-white/30'
                        }`}
                      >
                        {pct}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleGuidesToggle}
                  data-testid="guides-toggle"
                  aria-pressed={showGuides}
                  title={isAr ? 'خطوط المحاذاة الهندسية' : 'Toggle explode guide lines'}
                  className={`inline-flex items-center gap-1 px-2 py-1 text-[10.5px] font-medium border transition-colors cursor-pointer ${
                    showGuides
                      ? 'border-[#E5B95C]/70 text-[#E5B95C] bg-[#E5B95C]/10'
                      : 'border-white/12 text-white/50 hover:text-white hover:border-white/30'
                  }`}
                >
                  <Crosshair className="w-3 h-3" />
                  <span>{isAr ? 'خطوط' : 'Axes'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleLabelsToggle}
                  data-testid="labels-toggle"
                  aria-pressed={showLabels}
                  title={isAr ? 'تسميات القطع عند التفكيك' : 'Toggle exploded part labels'}
                  className={`inline-flex items-center gap-1 px-2 py-1 text-[10.5px] font-medium border transition-colors cursor-pointer ${
                    showLabels
                      ? 'border-[#34D399]/70 text-[#6EE7B7] bg-[#10B981]/12'
                      : 'border-white/12 text-white/50 hover:text-white hover:border-white/30'
                  }`}
                >
                  <Tag className="w-3 h-3" />
                  <span>{isAr ? 'تسميات' : 'Labels'}</span>
                </button>
              </div>

              <span className="hidden lg:inline-block w-px h-4 bg-white/15" aria-hidden="true" />

              {/* Cutaway Cross-Section & Animated Water Flow */}
              <div className="flex items-center gap-1" role="group" aria-label={isAr ? 'مقطع وتدفق المياه' : 'Cutaway and water flow'}>
                <button
                  type="button"
                  onClick={handleCutawayToggle}
                  data-testid="cutaway-toggle"
                  aria-pressed={cutaway}
                  title={isAr ? 'عرض المقطع العرضي الداخلي' : 'Toggle internal cross-section cutaway'}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                    cutaway
                      ? 'bg-[#10B981]/25 border-[#34D399] text-white'
                      : 'bg-transparent border-white/15 text-white/70 hover:text-white hover:border-[#34D399]/60'
                  }`}
                >
                  <Scissors className="w-3 h-3" />
                  <span>{isAr ? 'مقطع' : 'Cutaway'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleFlowToggle}
                  data-testid="flow-toggle"
                  aria-pressed={flowEnabled}
                  title={isAr ? 'تشغيل أو إيقاف تدفق المياه' : 'Toggle animated water flow'}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                    flowEnabled
                      ? 'bg-[#06B6D4]/22 border-[#22D3EE] text-[#E0F2FE]'
                      : 'bg-transparent border-white/15 text-white/70 hover:text-white hover:border-[#22D3EE]/60'
                  }`}
                >
                  <Droplets className="w-3 h-3" />
                  <span>{isAr ? 'تدفق' : 'Flow'}</span>
                </button>
              </div>

              <span className="hidden lg:inline-block w-px h-4 bg-white/15" aria-hidden="true" />

              {/* Interactive Valve Open/Close */}
              {currentModelMeta.hasValveAction && (
                <>
                  <button
                    type="button"
                    onClick={handleValveToggle}
                    data-testid="valve-toggle"
                    aria-pressed={!valveOpen}
                    className={`px-2.5 py-1 text-[11px] font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                      valveOpen
                        ? 'bg-transparent border-white/20 text-white/85 hover:border-[#34D399]'
                        : 'bg-[#D1262C]/25 border-[#EF4444] text-white'
                    }`}
                  >
                    {valveOpen
                      ? isAr
                        ? 'إغلاق المحبس'
                        : 'Close Valve'
                      : isAr
                        ? 'فتح المحبس'
                        : 'Open Valve'}
                  </button>
                  <span className="hidden lg:inline-block w-px h-4 bg-white/15" aria-hidden="true" />
                </>
              )}

              {/* Camera Presets */}
              <div className="flex items-center gap-1" role="group" aria-label={isAr ? 'زوايا العرض' : 'Camera views'}>
                {PRESET_ORDER.map((key) => {
                  const preset = CAMERA_PRESETS[key];
                  const active = activePreset === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handlePreset(key)}
                      data-testid={`preset-${key}`}
                      aria-pressed={active}
                      className={`px-2 py-1 text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'text-[#34D399] underline underline-offset-4'
                          : 'text-white/60 hover:text-white'
                      }`}
                    >
                      {isAr ? preset.labelAr : preset.labelEn}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={handleReset}
                  title={isAr ? 'إعادة الضبط' : 'Reset view'}
                  aria-label={isAr ? 'إعادة الضبط' : 'Reset view'}
                  className="p-1 text-white/55 hover:text-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
