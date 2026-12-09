import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface ScrollStorySectionProps {
  glowHex: string;
}

const CHAPTERS = [
  {
    index: '01',
    title: 'Origin',
    subtitle: 'Born of Volcanic Silence',
    body: 'Each rough crystal is selected for absolute optical clarity before a single facet is charted—sourced exclusively from certified ethical ateliers.',
  },
  {
    index: '02',
    title: 'Craft',
    subtitle: 'Architectural Precision',
    body: 'Master lapidaries calibrate 58 symmetry planes at microscopic tolerances so violet and white fire refract seamlessly from every angle.',
  },
  {
    index: '03',
    title: 'Legacy',
    subtitle: 'Numbered Heirlooms',
    body: 'Every Malka Akbar jewel and sculpted clutch carries an individual archive stamp—designed to outlast trends and illuminate generations.',
  },
];

// Reusable module-scoped math helpers (Zero GC in render loop)
const _tmpColor = new THREE.Color();
const _tmpMatrix = new THREE.Matrix4();
const _tmpPos = new THREE.Vector3();
const _tmpQuat = new THREE.Quaternion();
const _tmpScale = new THREE.Vector3();
const _tmpEuler = new THREE.Euler();

export function ScrollStorySection({ glowHex }: ScrollStorySectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasMountRef = useRef<HTMLDivElement | null>(null);

  const progressRef = useRef(0);
  const glowHexRef = useRef(glowHex);

  const [progress, setProgress] = useState(0);
  const [activeChapter, setActiveChapter] = useState(0);

  useEffect(() => {
    glowHexRef.current = glowHex;
  }, [glowHex]);

  // Track vertical scroll through 400vh story section
  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const el = sectionRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
        const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
        progressRef.current = raw;
        setProgress(raw);

        if (raw < 0.34) setActiveChapter(0);
        else if (raw < 0.68) setActiveChapter(1);
        else setActiveChapter(2);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Three.js Composite 3D Gem Scene
  useEffect(() => {
    const mount = canvasMountRef.current;
    if (!mount) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = (() => {
      const probeCanvas = document.createElement('canvas');
      const gl = probeCanvas.getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = mount.clientWidth || window.innerWidth;
    const height = mount.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 6.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    mount.appendChild(renderer.domElement);

    // Mandatory Studio Reflection Environment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Balanced 3-point studio lighting + dynamic neon point light
    const hemiLight = new THREE.HemisphereLight(0xd8c8ff, 0x160a2e, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.4);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe040ff, 2.1);
    rimLight.position.set(-5, -2, -4);
    scene.add(rimLight);

    const neonPointLight = new THREE.PointLight(new THREE.Color(glowHexRef.current), 4.5, 18);
    neonPointLight.position.set(0, -1.8, 3.2);
    scene.add(neonPointLight);

    // Composite 3D Gem Group (Multi-part faceted silhouette)
    const gemGroup = new THREE.Group();
    scene.add(gemGroup);

    // 1. Primary Brilliant-Cut Crown + Pavilion (LatheGeometry with 8 crisp facets)
    const profilePoints = [
      new THREE.Vector2(0.001, -1.55), // Culet tip
      new THREE.Vector2(1.18, 0.18), // Girdle
      new THREE.Vector2(1.18, 0.28), // Girdle edge
      new THREE.Vector2(0.76, 0.72), // Crown bezel
      new THREE.Vector2(0.001, 0.72), // Table center
    ];
    const outerGemGeo = new THREE.LatheGeometry(profilePoints, 8);
    outerGemGeo.computeVertexNormals();

    const outerGemMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#f7f2ff'),
      metalness: 0.05,
      roughness: 0.04,
      transmission: isSoftwareGl ? 0 : 0.92,
      transparent: true,
      opacity: isSoftwareGl ? 0.55 : 1,
      ior: 2.417,
      thickness: 1.8,
      iridescence: 0.85,
      iridescenceIOR: 1.4,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      flatShading: true,
      envMapIntensity: 1.8,
    });
    const outerGemMesh = new THREE.Mesh(outerGemGeo, outerGemMat);
    gemGroup.add(outerGemMesh);

    // 2. Inner Luminous Faceted Core
    const coreGeo = new THREE.OctahedronGeometry(0.56, 0);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#7b2cff'),
      emissive: new THREE.Color('#5a1fd1'),
      emissiveIntensity: 1.15,
      metalness: 0.35,
      roughness: 0.18,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.position.y = -0.15;
    gemGroup.add(coreMesh);

    // 3. Faceted Wireframe Cage (highlights precision cut geometry)
    const edgesGeo = new THREE.EdgesGeometry(outerGemGeo, 1);
    const edgesMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(glowHexRef.current),
      transparent: true,
      opacity: 0.55,
    });
    const edgesLines = new THREE.LineSegments(edgesGeo, edgesMat);
    edgesLines.scale.setScalar(1.012);
    gemGroup.add(edgesLines);

    // 4. Sculpted Platinum Orbital Ring 1
    const ring1Geo = new THREE.TorusGeometry(1.72, 0.025, 16, 72);
    const ring1Mat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#f5e6c8'),
      metalness: 0.95,
      roughness: 0.14,
      anisotropy: 0.8,
    });
    const ring1Mesh = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1Mesh.rotation.x = Math.PI * 0.38;
    gemGroup.add(ring1Mesh);

    // 5. Violet-Platinum Secondary Orbital Ring 2
    const ring2Geo = new THREE.TorusGeometry(2.05, 0.018, 16, 72);
    const ring2Mat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#b48bff'),
      metalness: 0.88,
      roughness: 0.25,
    });
    const ring2Mesh = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2Mesh.rotation.y = Math.PI * 0.28;
    ring2Mesh.rotation.x = -Math.PI * 0.3;
    gemGroup.add(ring2Mesh);

    // 6. Instanced Orbiting Baguette Gem Satellites
    const satCount = 8;
    const satGeo = new THREE.OctahedronGeometry(0.11, 0);
    const satMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ffffff'),
      emissive: new THREE.Color(glowHexRef.current),
      emissiveIntensity: 0.65,
      metalness: 0.2,
      roughness: 0.1,
      flatShading: true,
    });
    const satInstanced = new THREE.InstancedMesh(satGeo, satMat, satCount);
    satInstanced.frustumCulled = false;
    gemGroup.add(satInstanced);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const onResize = () => {
      if (!mount) return;
      const w = mount.clientWidth || window.innerWidth;
      const h = mount.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let frameId = 0;
    let smoothedProgress = 0;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      // Exponentially damp scroll progress
      smoothedProgress = THREE.MathUtils.damp(smoothedProgress, progressRef.current, 6, delta);

      // Update dynamic glow colors
      _tmpColor.set(glowHexRef.current);
      neonPointLight.color.copy(_tmpColor);
      edgesMat.color.copy(_tmpColor);
      satMat.emissive.copy(_tmpColor);

      // Scroll-driven gem spin, facet scale, and orbital ring choreography
      const baseSpin = prefersReducedMotion ? 0 : elapsed * 0.32;
      gemGroup.rotation.y = baseSpin + smoothedProgress * Math.PI * 3.2;
      gemGroup.rotation.x = Math.sin(smoothedProgress * Math.PI) * 0.42;
      gemGroup.rotation.z = Math.cos(smoothedProgress * Math.PI * 2) * 0.14;

      const scaleTarget = 0.92 + Math.sin(smoothedProgress * Math.PI) * 0.28;
      gemGroup.scale.setScalar(scaleTarget);

      // Core pulses subtly as chapters shift
      coreMesh.rotation.y = -elapsed * 0.45 - smoothedProgress * 2.5;
      coreMat.emissiveIntensity = 0.9 + smoothedProgress * 1.1;

      // Orbital rings expand & tilt across chapters
      ring1Mesh.rotation.z = elapsed * 0.22 + smoothedProgress * 2.2;
      ring1Mesh.scale.setScalar(1 + smoothedProgress * 0.18);

      ring2Mesh.rotation.x = -Math.PI * 0.3 + smoothedProgress * 1.8;
      ring2Mesh.rotation.z = -elapsed * 0.18;
      ring2Mesh.scale.setScalar(1 + Math.sin(smoothedProgress * Math.PI) * 0.22);

      // Update instanced orbiting diamond satellites
      for (let i = 0; i < satCount; i++) {
        const theta = (i / satCount) * Math.PI * 2 + elapsed * 0.35 + smoothedProgress * Math.PI;
        const radius = 1.65 + smoothedProgress * 0.48;
        _tmpPos.set(
          Math.cos(theta) * radius,
          Math.sin(theta * 2 + smoothedProgress * 4) * 0.52,
          Math.sin(theta) * radius
        );
        _tmpEuler.set(theta, elapsed * 0.8 + i, theta * 0.5);
        _tmpQuat.setFromEuler(_tmpEuler);
        _tmpScale.setScalar(0.8 + 0.35 * Math.sin(elapsed * 1.5 + i));
        _tmpMatrix.compose(_tmpPos, _tmpQuat, _tmpScale);
        satInstanced.setMatrixAt(i, _tmpMatrix);
      }
      satInstanced.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);

      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);

      outerGemGeo.dispose();
      outerGemMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      edgesGeo.dispose();
      edgesMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      satGeo.dispose();
      satMat.dispose();
      envTarget.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      aria-label="The Malka Akbar Craftsmanship Story"
      className="relative h-[400vh]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center">
        {/* Background Atmospheric Radial Glow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 60% 50%, rgba(90, 31, 209, 0.22) 0%, rgba(7, 4, 13, 0.92) 65%)',
          }}
        />

        {/* Isolated Three.js WebGL Mount (Zero React overlays inside this container) */}
        <div
          ref={canvasMountRef}
          aria-hidden="true"
          className="absolute inset-0 lg:left-[26%] pointer-events-none"
        />

        {/* Editorial Story Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 relative min-h-[300px] flex flex-col justify-center">
            <div className="text-xs uppercase tracking-[0.24em] text-[#9a8bb8] mb-5">
              The Atelier Chronicle
            </div>

            <div className="relative min-h-[240px]">
              {CHAPTERS.map((chapter, idx) => {
                const isActive = activeChapter === idx;
                return (
                  <article
                    key={chapter.index}
                    aria-hidden={!isActive}
                    className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isActive
                        ? 'relative opacity-100 translate-y-0 blur-0'
                        : 'absolute inset-0 opacity-0 translate-y-6 blur-md pointer-events-none'
                    }`}
                  >
                    <div className="flex items-baseline gap-4 mb-3">
                      <span
                        className="font-mono-tabular text-sm tracking-[0.2em]"
                        style={{ color: 'var(--glow)' }}
                      >
                        {chapter.index}
                      </span>
                      <h2 className="font-serif-display text-5xl sm:text-6xl font-medium text-[#f3eeff] tracking-tight">
                        {chapter.title}
                      </h2>
                    </div>

                    <p className="font-serif-display italic text-xl sm:text-2xl text-[#f5e6c8] mb-4">
                      {chapter.subtitle}
                    </p>

                    <p className="text-sm sm:text-base text-[#9a8bb8] leading-relaxed max-w-md">
                      {chapter.body}
                    </p>
                  </article>
                );
              })}
            </div>

            {/* Neon Story Progress Bar */}
            <div className="mt-10 max-w-md">
              <div className="flex items-center justify-between text-xs font-mono-tabular text-[#9a8bb8] mb-2.5">
                {CHAPTERS.map((ch, idx) => (
                  <span
                    key={ch.index}
                    className={`transition-colors duration-300 ${
                      activeChapter === idx ? 'text-[#f3eeff]' : 'text-[#9a8bb8]/50'
                    }`}
                  >
                    {ch.index} · {ch.title}
                  </span>
                ))}
              </div>
              <div className="w-full h-[2px] bg-[#5a1fd1]/30 overflow-hidden">
                <div
                  className="h-full origin-left transition-transform duration-100"
                  style={{
                    transform: `scaleX(${Math.max(0.04, progress)})`,
                    background: 'linear-gradient(90deg, #5a1fd1 0%, #e040ff 55%, var(--glow) 100%)',
                    boxShadow: '0 0 14px rgba(var(--glow-rgb), 0.75)',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
