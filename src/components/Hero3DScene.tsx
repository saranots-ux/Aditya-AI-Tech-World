import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface Hero3DSceneProps {
  activeSlideIndex: number;
  accentHex: string;
  secondaryHex: string;
  className?: string;
}

const SOFTWARE_GL_REGEX = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i;

function detectSoftwareGl(gl: WebGLRenderingContext | WebGL2RenderingContext): boolean {
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (!ext) return false;
    const rendererStr = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) ?? '');
    return SOFTWARE_GL_REGEX.test(rendererStr);
  } catch {
    return false;
  }
}

/**
 * Generates a soft procedural radial glow texture on an offscreen canvas (zero external assets).
 */
function createGlowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.24, 'rgba(220, 240, 255, 0.72)');
    grad.addColorStop(0.55, 'rgba(96, 165, 250, 0.18)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// Pre-allocated math helpers outside render loop to eliminate GC churn
const _targetPrimary = new THREE.Color();
const _targetSecondary = new THREE.Color();
const _dummy = new THREE.Object3D();

export function Hero3DScene({
  activeSlideIndex,
  accentHex,
  secondaryHex,
  className = '',
}: Hero3DSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const slideStateRef = useRef({ index: activeSlideIndex, accentHex, secondaryHex });

  useEffect(() => {
    slideStateRef.current = { index: activeSlideIndex, accentHex, secondaryHex };
  }, [activeSlideIndex, accentHex, secondaryHex]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      const probeCanvas = document.createElement('canvas');
      const probeGl =
        (probeCanvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
        (probeCanvas.getContext('webgl') as WebGLRenderingContext | null);
      if (!probeGl) return;

      const isSoftwareGl = detectSoftwareGl(probeGl);
      const loseExt = probeGl.getExtension('WEBGL_lose_context');
      if (loseExt) loseExt.loseContext();

      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      renderer.setClearColor(0x000000, 0);

      const width = Math.max(mount.clientWidth, 1);
      const height = Math.max(mount.clientHeight, 1);
      renderer.setSize(width, height, false);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.display = 'block';
      renderer.domElement.setAttribute('aria-hidden', 'true');

      while (mount.firstChild) {
        mount.removeChild(mount.firstChild);
      }
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 80);
      camera.position.set(0, 0.1, 8.6);
      camera.lookAt(0, 0, 0);

      // Studio PBR reflections for crisp metallic micro-ring glints
      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      const envRenderTarget = pmremGenerator.fromScene(roomEnv, 0.04);
      scene.environment = envRenderTarget.texture;
      scene.environmentIntensity = 0.7;
      roomEnv.dispose();
      pmremGenerator.dispose();

      // Subtle warm/cool lighting matching futuristic banner mood
      scene.add(new THREE.HemisphereLight(0x93c5fd, 0x061224, 0.9));
      const keyLight = new THREE.DirectionalLight(0xfff3dc, 2.2);
      keyLight.position.set(6, 5, 6);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x3b82f6, 1.8);
      rimLight.position.set(-5, -2, -3);
      scene.add(rimLight);

      const geometries: THREE.BufferGeometry[] = [];
      const materials: THREE.Material[] = [];
      const textures: THREE.Texture[] = [];

      const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
        geometries.push(g);
        return g;
      };
      const trackMat = <T extends THREE.Material>(m: T): T => {
        materials.push(m);
        return m;
      };

      const glowTex = createGlowTexture();
      textures.push(glowTex);

      // Composite 3D Holographic Orbital Assembly anchored toward the right focal zone
      const orbitalRig = new THREE.Group();
      scene.add(orbitalRig);

      const isWideLayout = width >= 960;
      orbitalRig.position.set(isWideLayout ? 3.1 : 0.4, 0.05, -0.4);

      const currentPrimary = new THREE.Color(slideStateRef.current.accentHex);
      const currentSecondary = new THREE.Color(slideStateRef.current.secondaryHex);

      // Part 1: Outer ultra-thin luminous holographic ring
      const outerRingGeo = trackGeo(new THREE.TorusGeometry(3.25, 0.014, 12, 128));
      const outerRingMat = trackMat(
        new THREE.MeshBasicMaterial({
          color: currentPrimary.clone(),
          transparent: true,
          opacity: 0.42,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
      outerRing.rotation.set(Math.PI / 2.6, 0.25, 0.15);
      orbitalRig.add(outerRing);

      // Part 2: Mid brushed-titanium precision calibration ring
      const midRingGeo = trackGeo(new THREE.TorusGeometry(2.68, 0.018, 16, 112));
      const midRingMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: 0xdbeafe,
          metalness: 0.92,
          roughness: 0.22,
          emissive: currentPrimary.clone(),
          emissiveIntensity: 0.55,
          transparent: true,
          opacity: 0.72,
        }),
      );
      const midRing = new THREE.Mesh(midRingGeo, midRingMat);
      midRing.rotation.set(-Math.PI / 3.4, -0.32, 0.4);
      orbitalRig.add(midRing);

      // Part 3: Inner warm secondary energy arc
      const innerRingGeo = trackGeo(new THREE.TorusGeometry(2.15, 0.012, 12, 96, Math.PI * 1.45));
      const innerRingMat = trackMat(
        new THREE.MeshBasicMaterial({
          color: currentSecondary.clone(),
          transparent: true,
          opacity: 0.55,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
      innerRing.rotation.set(Math.PI / 2.2, 0.5, -0.25);
      orbitalRig.add(innerRing);

      // Part 4: Subtle tilted geometric wire icosahedron halo
      const haloGeo = trackGeo(new THREE.IcosahedronGeometry(2.42, 0));
      const haloEdgesGeo = trackGeo(new THREE.EdgesGeometry(haloGeo));
      const haloMat = trackMat(
        new THREE.LineBasicMaterial({
          color: currentPrimary.clone(),
          transparent: true,
          opacity: 0.18,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      const haloWire = new THREE.LineSegments(haloEdgesGeo, haloMat);
      orbitalRig.add(haloWire);

      // Part 5: Soft ambient volumetric core glow sprite
      const coreGlowMat = trackMat(
        new THREE.SpriteMaterial({
          map: glowTex,
          color: currentPrimary.clone(),
          transparent: true,
          opacity: 0.26,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      const coreGlow = new THREE.Sprite(coreGlowMat);
      coreGlow.scale.set(6.2, 6.2, 1);
      orbitalRig.add(coreGlow);

      // Part 6: Instanced glowing orbiting micro-nodes (44 nodes in 2 harmonic rings)
      const nodeCount = 44;
      const nodeGeo = trackGeo(new THREE.OctahedronGeometry(0.055, 0));
      const nodeMat = trackMat(
        new THREE.MeshBasicMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0.85,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      const orbitingNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
      orbitingNodes.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      const colPrimary = new THREE.Color(slideStateRef.current.accentHex);
      const colSecondary = new THREE.Color(slideStateRef.current.secondaryHex);
      for (let i = 0; i < nodeCount; i++) {
        orbitingNodes.setColorAt(i, i % 5 === 0 ? colSecondary : colPrimary);
      }
      if (orbitingNodes.instanceColor) {
        orbitingNodes.instanceColor.needsUpdate = true;
      }
      orbitalRig.add(orbitingNodes);

      const updateNodes = (elapsed: number) => {
        for (let i = 0; i < nodeCount; i++) {
          const isOuter = i < 26;
          const idx = isOuter ? i : i - 26;
          const total = isOuter ? 26 : 18;
          const angle = (idx / total) * Math.PI * 2 + elapsed * (isOuter ? 0.14 : -0.2);
          const radius = isOuter ? 3.25 + (i % 3) * 0.16 : 2.68;
          const tilt = isOuter ? 0.45 : -0.58;
          const x = Math.cos(angle) * radius;
          const z = Math.sin(angle) * radius;
          const y = Math.sin(angle * 2 + idx) * (isOuter ? 0.25 : 0.35);
          _dummy.position.set(x, y * Math.cos(tilt) + z * Math.sin(tilt) * 0.38, z * 0.65);
          const s = i % 5 === 0 ? 1.4 : 0.72 + Math.sin(elapsed * 1.8 + i) * 0.18;
          _dummy.scale.setScalar(s);
          _dummy.rotation.set(elapsed * 0.5 + i, elapsed * 0.7, 0);
          _dummy.updateMatrix();
          orbitingNodes.setMatrixAt(i, _dummy.matrix);
        }
        orbitingNodes.instanceMatrix.needsUpdate = true;
        orbitingNodes.computeBoundingSphere();
      };
      updateNodes(0);

      // Part 7: Full-banner drifting glowing atmospheric star/data dust
      const dustCount = 110;
      const dustPos = new Float32Array(dustCount * 3);
      for (let i = 0; i < dustCount; i++) {
        const seed = i * 9301 + 49297;
        const r1 = (seed % 233280) / 233280;
        const r2 = ((seed * 7) % 233280) / 233280;
        const r3 = ((seed * 13) % 233280) / 233280;
        dustPos[i * 3] = (r1 - 0.35) * 16;
        dustPos[i * 3 + 1] = (r2 - 0.5) * 7.8;
        dustPos[i * 3 + 2] = -3.5 + r3 * 4.5;
      }
      const dustGeo = trackGeo(new THREE.BufferGeometry());
      dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
      const dustMat = trackMat(
        new THREE.PointsMaterial({
          map: glowTex,
          color: currentPrimary.clone(),
          size: 0.24,
          transparent: true,
          opacity: 0.62,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          sizeAttenuation: true,
        }),
      );
      const dustField = new THREE.Points(dustGeo, dustMat);
      scene.add(dustField);

      // Smooth pointer parallax listener attached to window (canvas itself is pointer-events-none)
      let targetPointerX = 0;
      let targetPointerY = 0;
      let curPointerX = 0;
      let curPointerY = 0;

      const onPointerMove = (e: PointerEvent) => {
        const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
        const ny = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
        targetPointerX = nx * 0.48;
        targetPointerY = ny * 0.28;
      };
      window.addEventListener('pointermove', onPointerMove, { passive: true });

      // Responsive framing
      const handleResize = () => {
        const w = Math.max(mount.clientWidth, 1);
        const h = Math.max(mount.clientHeight, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
        const wide = w >= 960;
        orbitalRig.position.x = wide ? 3.1 : 0.4;
        orbitalRig.scale.setScalar(wide ? 1 : 0.8);
        if (prefersReducedMotion) {
          renderer.render(scene, camera);
        }
      };

      const resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(mount);
      handleResize();

      // Software WebGL fence-synced pacing helper
      const gl2 = renderer.getContext() as WebGL2RenderingContext;
      const canFence = isSoftwareGl && typeof gl2.fenceSync === 'function';
      let disposed = false;
      let rafId = 0;
      let timerId = 0;

      const afterDraw = (cb: () => void) => {
        if (disposed) return;
        if (!canFence) {
          timerId = window.setTimeout(cb, 80);
          return;
        }
        const fence = gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0);
        if (!fence) {
          timerId = window.setTimeout(cb, 80);
          return;
        }
        gl2.flush();
        const poll = () => {
          if (disposed) {
            gl2.deleteSync(fence);
            return;
          }
          const status = gl2.clientWaitSync(fence, 0, 0);
          if (status === gl2.ALREADY_SIGNALED || status === gl2.CONDITION_SATISFIED) {
            gl2.deleteSync(fence);
            timerId = window.setTimeout(cb, 80);
          } else if (status === gl2.WAIT_FAILED) {
            gl2.deleteSync(fence);
            timerId = window.setTimeout(cb, 80);
          } else {
            timerId = window.setTimeout(poll, 16);
          }
        };
        poll();
      };

      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }

      const clock = new THREE.Clock();
      let elapsed = 0;
      let currentTiltOffset = 0;

      const renderFrame = () => {
        if (disposed) return;
        const delta = Math.min(clock.getDelta(), 0.05);
        elapsed += delta;

        // Smoothly damp accent colors to match active hero slide
        _targetPrimary.set(slideStateRef.current.accentHex);
        _targetSecondary.set(slideStateRef.current.secondaryHex);
        const lerpAlpha = 1 - Math.exp(-3.2 * delta);
        currentPrimary.lerp(_targetPrimary, lerpAlpha);
        currentSecondary.lerp(_targetSecondary, lerpAlpha);

        outerRingMat.color.copy(currentPrimary);
        midRingMat.emissive.copy(currentPrimary);
        innerRingMat.color.copy(currentSecondary);
        haloMat.color.copy(currentPrimary);
        coreGlowMat.color.copy(currentPrimary);
        dustMat.color.copy(currentPrimary);

        // Smooth pointer parallax + slide-driven tilt choreography
        curPointerX = THREE.MathUtils.damp(curPointerX, targetPointerX, 4, delta);
        curPointerY = THREE.MathUtils.damp(curPointerY, targetPointerY, 4, delta);
        const targetTilt = slideStateRef.current.index * 0.24;
        currentTiltOffset = THREE.MathUtils.damp(currentTiltOffset, targetTilt, 3, delta);

        orbitalRig.rotation.y = curPointerX * 0.45 + currentTiltOffset + elapsed * 0.08;
        orbitalRig.rotation.x = curPointerY * 0.35 + Math.sin(elapsed * 0.45) * 0.06;

        outerRing.rotation.z = elapsed * 0.12;
        midRing.rotation.x = -Math.PI / 3.4 + elapsed * 0.18;
        innerRing.rotation.z = -elapsed * 0.26;
        haloWire.rotation.y = -elapsed * 0.09;
        haloWire.rotation.x = elapsed * 0.05;

        dustField.position.x = -curPointerX * 0.65;
        dustField.position.y = curPointerY * 0.42;
        dustField.rotation.y = elapsed * 0.015;

        updateNodes(elapsed);

        renderer.render(scene, camera);

        if (isSoftwareGl) {
          afterDraw(renderFrame);
        } else {
          rafId = requestAnimationFrame(renderFrame);
        }
      };

      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      } else {
        renderFrame();
      }

      return () => {
        disposed = true;
        cancelAnimationFrame(rafId);
        window.clearTimeout(timerId);
        resizeObserver.disconnect();
        window.removeEventListener('pointermove', onPointerMove);

        geometries.forEach((g) => g.dispose());
        materials.forEach((m) => m.dispose());
        textures.forEach((t) => t.dispose());
        envRenderTarget.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === mount) {
          mount.removeChild(renderer.domElement);
        }
      };
    } catch {
      // Gracefully skip 3D overlay if WebGL is unavailable; CGI background renders cleanly
    }
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
