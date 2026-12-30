import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface Hero3DSceneProps {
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

export function Hero3DScene({ className = '' }: Hero3DSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const mount = mountRef.current;
    if (!container || !mount) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      const probeCanvas = document.createElement('canvas');
      const probeGl =
        (probeCanvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
        (probeCanvas.getContext('webgl') as WebGLRenderingContext | null);

      if (!probeGl) {
        setFallback(true);
        return;
      }

      const isSoftwareGl = detectSoftwareGl(probeGl);
      const loseExt = probeGl.getExtension('WEBGL_lose_context');
      if (loseExt) loseExt.loseContext();

      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
      });

      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
      renderer.setClearColor(0x061224, 1);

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

      // Scene & Atmospheric Depth
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x061224);
      scene.fog = new THREE.FogExp2(0x061224, 0.055);

      const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 60);
      camera.position.set(0, 0.15, 6.2);
      camera.lookAt(0, 0, 0);

      // Studio PBR reflections via RoomEnvironment on all devices
      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      const envRenderTarget = pmremGenerator.fromScene(roomEnv, 0.04);
      scene.environment = envRenderTarget.texture;
      scene.environmentIntensity = 0.85;
      roomEnv.dispose();
      pmremGenerator.dispose();

      // Balanced Three-Point Warm/Cool Studio Lighting
      const hemiLight = new THREE.HemisphereLight(0x9bc4ff, 0x0b172c, 0.95);
      hemiLight.position.set(0, 8, 0);
      scene.add(hemiLight);

      const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.7);
      keyLight.position.set(5.2, 6.0, 5.5);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x2563eb, 2.0);
      rimLight.position.set(-5.8, -2.5, -4.5);
      scene.add(rimLight);

      const accentLight = new THREE.PointLight(0xe07a16, 2.1, 14, 2);
      accentLight.position.set(3.2, -2.1, 3.4);
      scene.add(accentLight);

      // Track disposable assets
      const geometries: THREE.BufferGeometry[] = [];
      const materials: THREE.Material[] = [];

      const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
        geometries.push(g);
        return g;
      };
      const trackMat = <T extends THREE.Material>(m: T): T => {
        materials.push(m);
        return m;
      };

      // Root composite assembly (8 distinct engineered sub-parts)
      const coreAssembly = new THREE.Group();
      scene.add(coreAssembly);

      // Subtle architectural base tilt
      coreAssembly.rotation.set(0.28, -0.35, 0.08);

      // Shared PBR Materials with deliberate roughness & metalness contrast
      const brushedTitaniumMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: 0xcbd5e1,
          metalness: 0.9,
          roughness: 0.24,
        }),
      );

      const anodizedCobaltMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: 0x1d4ed8,
          metalness: 0.78,
          roughness: 0.36,
        }),
      );

      const matteGraphiteMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: 0x1e293b,
          metalness: 0.12,
          roughness: 0.78,
        }),
      );

      const amberBrassMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: 0xe07a16,
          metalness: 0.92,
          roughness: 0.2,
          emissive: 0x5c2b00,
          emissiveIntensity: 0.35,
        }),
      );

      const opticalCrystalMat = trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0xe0f2fe,
          metalness: 0.0,
          roughness: 0.07,
          ior: 1.66,
          transmission: isSoftwareGl ? 0 : 0.9,
          transparent: true,
          opacity: isSoftwareGl ? 0.44 : 1.0,
          thickness: 1.35,
          attenuationColor: new THREE.Color(0x155eef),
          attenuationDistance: 2.1,
          clearcoat: 1.0,
          clearcoatRoughness: 0.04,
        }),
      );

      const nucleusMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: 0x155eef,
          emissive: 0x2563eb,
          emissiveIntensity: 1.3,
          metalness: 0.2,
          roughness: 0.38,
        }),
      );

      const latticeLineMat = trackMat(
        new THREE.LineBasicMaterial({
          color: 0x93c5fd,
          transparent: true,
          opacity: 0.65,
        }),
      );

      const meridianLineMat = trackMat(
        new THREE.LineBasicMaterial({
          color: 0x3b82f6,
          transparent: true,
          opacity: 0.28,
        }),
      );

      // Part 1: Outer Machined Titanium Gimbal Ring
      const outerRingGroup = new THREE.Group();
      const outerRingGeo = trackGeo(new THREE.TorusGeometry(1.92, 0.055, 24, 96));
      const outerRingMesh = new THREE.Mesh(outerRingGeo, brushedTitaniumMat);
      outerRingGroup.add(outerRingMesh);

      // Part 2: 8 Matte Graphite Stator Lugs mounted on Outer Ring (high roughness contrast)
      const lugGeo = trackGeo(new THREE.BoxGeometry(0.14, 0.2, 0.14));
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        const lug = new THREE.Mesh(lugGeo, matteGraphiteMat);
        lug.position.set(Math.cos(angle) * 1.92, Math.sin(angle) * 1.92, 0);
        lug.rotation.z = angle + Math.PI / 2;
        outerRingGroup.add(lug);
      }
      coreAssembly.add(outerRingGroup);

      // Part 3: Mid Anodized Cobalt Counter-Rotating Gimbal Ring
      const midRingGroup = new THREE.Group();
      const midRingGeo = trackGeo(new THREE.TorusGeometry(1.52, 0.048, 20, 80));
      const midRingMesh = new THREE.Mesh(midRingGeo, anodizedCobaltMat);
      midRingGroup.rotation.set(Math.PI / 3.2, Math.PI / 5, 0);
      midRingGroup.add(midRingMesh);

      // Part 4: 4 Precision Titanium Mounting Pins on Mid Ring
      const pinGeo = trackGeo(new THREE.CylinderGeometry(0.036, 0.036, 0.24, 16));
      for (let i = 0; i < 4; i++) {
        const angle = (i / 4) * Math.PI * 2;
        const pin = new THREE.Mesh(pinGeo, brushedTitaniumMat);
        pin.position.set(Math.cos(angle) * 1.52, Math.sin(angle) * 1.52, 0);
        pin.rotation.z = angle + Math.PI / 2;
        midRingGroup.add(pin);
      }
      coreAssembly.add(midRingGroup);

      // Part 5: Inner Warm Amber Calibration Ring
      const innerRingGroup = new THREE.Group();
      const innerRingGeo = trackGeo(new THREE.TorusGeometry(1.18, 0.022, 16, 72));
      const innerRingMesh = new THREE.Mesh(innerRingGeo, amberBrassMat);
      innerRingGroup.rotation.set(-Math.PI / 2.6, Math.PI / 4.2, 0);
      innerRingGroup.add(innerRingMesh);
      coreAssembly.add(innerRingGroup);

      // Part 6: Central Optical Crystal Core + Precision Wire Lattice
      const crystalGroup = new THREE.Group();
      const crystalGeo = trackGeo(new THREE.IcosahedronGeometry(0.76, 1));
      const crystalMesh = new THREE.Mesh(crystalGeo, opticalCrystalMat);
      crystalGroup.add(crystalMesh);

      const crystalEdgesGeo = trackGeo(new THREE.EdgesGeometry(crystalGeo));
      const crystalEdges = new THREE.LineSegments(crystalEdgesGeo, latticeLineMat);
      crystalEdges.scale.setScalar(1.012);
      crystalGroup.add(crystalEdges);

      // Part 7: Emissive Inner Octahedron Nucleus
      const nucleusGeo = trackGeo(new THREE.OctahedronGeometry(0.36, 0));
      const nucleusMesh = new THREE.Mesh(nucleusGeo, nucleusMat);
      crystalGroup.add(nucleusMesh);
      coreAssembly.add(crystalGroup);

      // Part 8: Subtle Outer Architectural Meridian Wire Cage
      const cageGeo = trackGeo(new THREE.OctahedronGeometry(2.38, 0));
      const cageEdgesGeo = trackGeo(new THREE.EdgesGeometry(cageGeo));
      const cageLines = new THREE.LineSegments(cageEdgesGeo, meridianLineMat);
      cageLines.rotation.set(0.18, 0.42, 0);
      coreAssembly.add(cageLines);

      // Part 9: Instanced Orbital Compute Nodes (2 balanced rings, 36 total nodes)
      const nodeCount = 36;
      const nodeGeo = trackGeo(new THREE.OctahedronGeometry(0.048, 0));
      const nodeMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: 0xe2e8f0,
          metalness: 0.85,
          roughness: 0.25,
          emissive: 0x1d4ed8,
          emissiveIntensity: 0.35,
        }),
      );
      const orbitalNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
      orbitalNodes.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      const dummy = new THREE.Object3D();
      const nodeColors = [
        new THREE.Color(0x93c5fd),
        new THREE.Color(0xe2e8f0),
        new THREE.Color(0xfbbf24),
      ];
      for (let i = 0; i < nodeCount; i++) {
        orbitalNodes.setColorAt(i, nodeColors[i % 9 === 0 ? 2 : i % 2 === 0 ? 0 : 1]);
      }
      if (orbitalNodes.instanceColor) {
        orbitalNodes.instanceColor.needsUpdate = true;
      }

      const updateNodes = (time: number) => {
        for (let i = 0; i < nodeCount; i++) {
          const isOuter = i < 22;
          const idx = isOuter ? i : i - 22;
          const total = isOuter ? 22 : 14;
          const baseAngle = (idx / total) * Math.PI * 2;
          const speed = isOuter ? 0.16 : -0.24;
          const radius = isOuter ? 2.24 : 1.72;
          const tilt = isOuter ? 0.42 : -0.58;
          const angle = baseAngle + time * speed;
          const x = Math.cos(angle) * radius;
          const z = Math.sin(angle) * radius;
          const y = Math.sin(angle * 2 + idx) * (isOuter ? 0.18 : 0.24);
          dummy.position.set(x, y * Math.cos(tilt) + z * Math.sin(tilt) * 0.45, z);
          const s = i % 9 === 0 ? 1.45 : 0.85 + Math.sin(time * 1.4 + i) * 0.15;
          dummy.scale.setScalar(s);
          dummy.rotation.set(time * 0.4 + i, time * 0.6, 0);
          dummy.updateMatrix();
          orbitalNodes.setMatrixAt(i, dummy.matrix);
        }
        orbitalNodes.instanceMatrix.needsUpdate = true;
        orbitalNodes.computeBoundingSphere();
      };

      updateNodes(0);
      coreAssembly.add(orbitalNodes);

      // Subtle star/grid backdrop points far behind core for spatial depth
      const dustCount = 120;
      const dustPositions = new Float32Array(dustCount * 3);
      for (let i = 0; i < dustCount; i++) {
        const theta = ((i * 137.5) % 360) * (Math.PI / 180);
        const phi = Math.acos(1 - (2 * (i + 0.5)) / dustCount);
        const r = 4.4 + (i % 7) * 0.45;
        dustPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        dustPositions[i * 3 + 1] = r * Math.cos(phi) * 0.72;
        dustPositions[i * 3 + 2] = -Math.abs(r * Math.sin(phi) * Math.sin(theta)) - 0.6;
      }
      const dustGeo = trackGeo(new THREE.BufferGeometry());
      dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
      const dustMat = trackMat(
        new THREE.PointsMaterial({
          color: 0x60a5fa,
          size: 0.04,
          transparent: true,
          opacity: 0.45,
          sizeAttenuation: true,
        }),
      );
      const dustPoints = new THREE.Points(dustGeo, dustMat);
      scene.add(dustPoints);

      // Interactive pointer parallax & drag state
      let pointerTargetX = 0;
      let pointerTargetY = 0;
      let dragOffsetX = 0;
      let dragOffsetY = 0;
      let isDragging = false;
      let lastDragX = 0;
      let lastDragY = 0;
      let currentTiltX = 0.28;
      let currentTiltY = -0.35;

      const onPointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        pointerTargetY = nx * 0.36;
        pointerTargetX = ny * 0.22;

        if (isDragging) {
          dragOffsetY += (e.clientX - lastDragX) * 0.008;
          dragOffsetX += (e.clientY - lastDragY) * 0.006;
          dragOffsetX = THREE.MathUtils.clamp(dragOffsetX, -0.7, 0.7);
          lastDragX = e.clientX;
          lastDragY = e.clientY;
        }
      };

      const onPointerDown = (e: PointerEvent) => {
        isDragging = true;
        lastDragX = e.clientX;
        lastDragY = e.clientY;
      };

      const onPointerUp = () => {
        isDragging = false;
      };

      const onPointerLeave = () => {
        isDragging = false;
        pointerTargetX = 0;
        pointerTargetY = 0;
      };

      container.addEventListener('pointermove', onPointerMove, { passive: true });
      container.addEventListener('pointerdown', onPointerDown, { passive: true });
      window.addEventListener('pointerup', onPointerUp, { passive: true });
      container.addEventListener('pointerleave', onPointerLeave, { passive: true });

      // ResizeObserver keeps camera & canvas crisp across bento grid breakpoints
      const handleResize = () => {
        const w = Math.max(mount.clientWidth, 1);
        const h = Math.max(mount.clientHeight, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
        if (prefersReducedMotion) {
          renderer.render(scene, camera);
        }
      };

      const resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(mount);

      // Software WebGL fence-synced pacing helper (never tight setTimeout loop)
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

      // Pre-compile shaders on hardware GPUs to prevent first-frame jank
      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }

      const clock = new THREE.Clock();
      let elapsed = 0;

      const renderFrame = () => {
        if (disposed) return;

        const delta = Math.min(clock.getDelta(), 0.05);
        elapsed += delta;

        // Smooth damped pointer parallax & drag recovery
        const targetX = 0.24 + pointerTargetX + dragOffsetX;
        const targetY = -0.3 + pointerTargetY + dragOffsetY + elapsed * 0.14;
        currentTiltX = THREE.MathUtils.damp(currentTiltX, targetX, 4.5, delta);
        currentTiltY = THREE.MathUtils.damp(currentTiltY, targetY, 4.5, delta);
        coreAssembly.rotation.x = currentTiltX;
        coreAssembly.rotation.y = currentTiltY;

        // Independent precision gimbal rotations
        outerRingGroup.rotation.z = elapsed * 0.12;
        midRingGroup.rotation.x = Math.PI / 3.2 + elapsed * 0.22;
        midRingGroup.rotation.y = Math.PI / 5 - elapsed * 0.16;
        innerRingGroup.rotation.y = elapsed * 0.34;
        innerRingGroup.rotation.z = Math.sin(elapsed * 0.5) * 0.25;
        crystalGroup.rotation.y = -elapsed * 0.28;
        crystalGroup.rotation.x = Math.sin(elapsed * 0.42) * 0.16;
        nucleusMesh.rotation.y = elapsed * 0.72;
        nucleusMesh.rotation.z = elapsed * 0.4;
        cageLines.rotation.y = -elapsed * 0.06;

        // Gentle vertical breathing motion
        coreAssembly.position.y = Math.sin(elapsed * 0.9) * 0.07;

        // Update orbital nodes & subtle backdrop rotation
        updateNodes(elapsed);
        dustPoints.rotation.y = elapsed * 0.02;

        renderer.render(scene, camera);

        if (isSoftwareGl) {
          afterDraw(renderFrame);
        } else {
          rafId = requestAnimationFrame(renderFrame);
        }
      };

      if (prefersReducedMotion) {
        updateNodes(0);
        renderer.render(scene, camera);
      } else {
        renderFrame();
      }

      return () => {
        disposed = true;
        cancelAnimationFrame(rafId);
        window.clearTimeout(timerId);
        resizeObserver.disconnect();
        container.removeEventListener('pointermove', onPointerMove);
        container.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointerup', onPointerUp);
        container.removeEventListener('pointerleave', onPointerLeave);

        geometries.forEach((g) => g.dispose());
        materials.forEach((m) => m.dispose());
        envRenderTarget.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === mount) {
          mount.removeChild(renderer.domElement);
        }
      };
    } catch {
      setFallback(true);
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full overflow-hidden bg-navy-950 select-none ${
        fallback ? '' : 'cursor-grab active:cursor-grabbing'
      } ${className}`}
    >
      {/* Isolated WebGL mount container: zero sibling overlays inside this ref */}
      <div ref={mountRef} className="absolute inset-0 h-full w-full" />

      {/* Graceful non-WebGL architectural fallback */}
      {fallback && (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_50%_45%,rgba(21,94,239,0.28),rgba(6,18,36,1)_72%)]"
        >
          <div className="relative flex h-48 w-48 items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-blue-400/35" />
            <div className="absolute inset-5 rounded-full border border-cobalt-600/60" />
            <div className="absolute inset-11 rotate-45 rounded-xl border border-amber-accent/65 bg-cobalt-600/20" />
            <div className="h-12 w-12 rotate-45 rounded-md bg-cobalt-600 shadow-[0_0_40px_rgba(21,94,239,0.65)]" />
          </div>
        </div>
      )}
    </div>
  );
}
