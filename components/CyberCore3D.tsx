"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function CyberCore3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 380;

    // Scene, Camera & Transparent Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 5.4;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Master Group (tilts toward cursor)
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // 1. Inner Glowing Solid Core
    const innerGeo = new THREE.OctahedronGeometry(0.85, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      wireframe: true,
      transparent: true,
      opacity: 0.55,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerCore);

    // 2. Outer Wireframe Geodesic Shell
    const outerGeo = new THREE.IcosahedronGeometry(1.45, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x34d399,
      wireframe: true,
      transparent: true,
      opacity: 0.32,
    });
    const outerShell = new THREE.Mesh(outerGeo, outerMat);
    coreGroup.add(outerShell);

    // 3. Vertex Data Nodes on the Outer Shell
    const nodesMat = new THREE.PointsMaterial({
      color: 0x6ee7b7,
      size: 0.065,
      transparent: true,
      opacity: 0.9,
    });
    const vertexNodes = new THREE.Points(outerGeo, nodesMat);
    coreGroup.add(vertexNodes);

    // 4. Orbital Cyber Rings
    const createRing = (radius: number, tube: number, opacity: number, rx: number, ry: number) => {
      const geo = new THREE.TorusGeometry(radius, tube, 8, 96);
      const mat = new THREE.MeshBasicMaterial({
        color: 0x10b981,
        transparent: true,
        opacity,
      });
      const ring = new THREE.Mesh(geo, mat);
      ring.rotation.x = rx;
      ring.rotation.y = ry;
      return ring;
    };

    const ring1 = createRing(1.95, 0.012, 0.45, Math.PI / 2.6, 0.3);
    const ring2 = createRing(2.25, 0.008, 0.25, -Math.PI / 3.2, -0.5);
    coreGroup.add(ring1, ring2);

    // 5. Ambient Matrix Particle Field
    const particleCount = 140;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 6.5;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x34d399,
      size: 0.03,
      transparent: true,
      opacity: 0.5,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Pointer Interaction State
    let targetX = 0;
    let targetY = 0;
    let isHovered = false;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetX = nx * 0.65;
      targetY = ny * 0.65;
    };

    const onPointerEnter = () => {
      isHovered = true;
    };
    const onPointerLeave = () => {
      isHovered = false;
      targetX = 0;
      targetY = 0;
    };

    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerenter", onPointerEnter);
    container.addEventListener("pointerleave", onPointerLeave);

    // Responsive Resize
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 380;
      const h = container.clientHeight || 380;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    // Animation Loop
    let animationId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      const speed = isHovered ? 1.8 : 1.0;

      innerCore.rotation.y += 0.012 * speed;
      innerCore.rotation.x -= 0.008 * speed;

      outerShell.rotation.y -= 0.005 * speed;
      outerShell.rotation.z += 0.003 * speed;
      vertexNodes.rotation.copy(outerShell.rotation);

      ring1.rotation.z += 0.008 * speed;
      ring2.rotation.z -= 0.006 * speed;

      particles.rotation.y = elapsed * 0.04;

      // Subtle pulse on inner core
      const scale = 1 + Math.sin(elapsed * 2.5) * 0.05;
      innerCore.scale.set(scale, scale, scale);

      // Smooth cursor tracking
      coreGroup.rotation.y += (targetX - coreGroup.rotation.y) * 0.06;
      coreGroup.rotation.x += (-targetY - coreGroup.rotation.x) * 0.06;

      renderer.render(scene, camera);
      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerenter", onPointerEnter);
      container.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      outerGeo.dispose();
      outerMat.dispose();
      nodesMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center rounded-2xl border border-emerald-500/25 bg-[#040a08]/80 p-4 shadow-[0_0_40px_-15px_rgba(16,185,129,0.3)] backdrop-blur-md">
      {/* Corner HUD Brackets */}
      <span className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t-2 border-l-2 border-emerald-400/70" />
      <span className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t-2 border-r-2 border-emerald-400/70" />
      <span className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b-2 border-l-2 border-emerald-400/70" />
      <span className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b-2 border-r-2 border-emerald-400/70" />

      {/* Top Telemetry Header */}
      <div className="flex w-full items-center justify-between px-2 text-[10px] tracking-widest text-emerald-400/75 uppercase">
        <span>SYS.CORE // WEBGL_3D</span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          ONLINE
        </span>
      </div>

      {/* 3D WebGL Canvas Container */}
      <div
        ref={containerRef}
        className="h-[320px] w-full max-w-[360px] cursor-crosshair sm:h-[360px]"
      />

      {/* Bottom Telemetry Caption */}
      <div className="w-full px-2 text-center text-[11px] text-emerald-300/60">
        [ MOVE CURSOR TO VECTOR-LOCK CORE ]
      </div>
    </div>
  );
}