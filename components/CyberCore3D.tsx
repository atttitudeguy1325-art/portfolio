"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function CyberCore3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const overdriveRef = useRef(0);
  const [isOverdrive, setIsOverdrive] = useState(false);

  const triggerShockwave = () => {
    overdriveRef.current = 1.0;
    setIsOverdrive(true);
    setTimeout(() => setIsOverdrive(false), 2600);
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 380;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 5.4;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // 1. Inner Core
    const innerGeo = new THREE.OctahedronGeometry(0.85, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      wireframe: true,
      transparent: true,
      opacity: 0.6,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerCore);

    // 2. Outer Geodesic Shell
    const outerGeo = new THREE.IcosahedronGeometry(1.45, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x34d399,
      wireframe: true,
      transparent: true,
      opacity: 0.32,
    });
    const outerShell = new THREE.Mesh(outerGeo, outerMat);
    coreGroup.add(outerShell);

    // 3. Vertex Data Nodes
    const nodesMat = new THREE.PointsMaterial({
      color: 0x6ee7b7,
      size: 0.065,
      transparent: true,
      opacity: 0.9,
    });
    const vertexNodes = new THREE.Points(outerGeo, nodesMat);
    coreGroup.add(vertexNodes);

    // 4. Shockwave Pulse Ring (expands on click)
    const pulseGeo = new THREE.RingGeometry(0.9, 1.02, 64);
    const pulseMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
    });
    const pulseRing = new THREE.Mesh(pulseGeo, pulseMat);
    coreGroup.add(pulseRing);

    // 5. Orbital Rings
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

    // 6. Ambient Matrix Particle Field
    const particleCount = 150;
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
      opacity: 0.55,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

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

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 380;
      const h = container.clientHeight || 380;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const emeraldColor = new THREE.Color(0x10b981);
    const cyanOverdriveColor = new THREE.Color(0x22d3ee);

    let animationId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      // Decay overdrive energy smoothly
      if (overdriveRef.current > 0.001) {
        overdriveRef.current *= 0.965;
      } else {
        overdriveRef.current = 0;
      }

      const od = overdriveRef.current;
      const speed = (isHovered ? 1.8 : 1.0) + od * 5.5;

      innerCore.rotation.y += 0.012 * speed;
      innerCore.rotation.x -= 0.008 * speed;

      outerShell.rotation.y -= 0.005 * speed;
      outerShell.rotation.z += 0.003 * speed;
      vertexNodes.rotation.copy(outerShell.rotation);

      ring1.rotation.z += 0.008 * speed;
      ring2.rotation.z -= 0.006 * speed;

      particles.rotation.y = elapsed * (0.04 + od * 0.35);

      // Expand outer shell & shift color during shockwave
      const corePulse = 1 + Math.sin(elapsed * 2.5) * 0.05 + od * 0.25;
      innerCore.scale.set(corePulse, corePulse, corePulse);

      const shellScale = 1 + od * 0.18;
      outerShell.scale.set(shellScale, shellScale, shellScale);
      vertexNodes.scale.set(shellScale, shellScale, shellScale);

      innerMat.color.lerpColors(emeraldColor, cyanOverdriveColor, od);
      outerMat.color.lerpColors(emeraldColor, cyanOverdriveColor, od);
      outerMat.opacity = 0.32 + od * 0.45;

      // Expanding shockwave ring
      if (od > 0.05) {
        const waveScale = 1 + (1 - od) * 2.6;
        pulseRing.scale.set(waveScale, waveScale, 1);
        pulseMat.opacity = od * 0.75;
      } else {
        pulseMat.opacity = 0;
      }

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
      pulseGeo.dispose();
      pulseMat.dispose();
      nodesMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      onClick={triggerShockwave}
      title="Click to trigger Cyber-Core shockwave"
      className={`relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border bg-[#040a08]/85 p-4 backdrop-blur-md transition-colors duration-300 ${
        isOverdrive
          ? "border-cyan-400/70 shadow-[0_0_50px_-10px_rgba(34,211,238,0.45)]"
          : "border-emerald-500/25 shadow-[0_0_40px_-15px_rgba(16,185,129,0.3)]"
      }`}
    >
      {/* Corner HUD Brackets */}
      <span className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t-2 border-l-2 border-emerald-400/70" />
      <span className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t-2 border-r-2 border-emerald-400/70" />
      <span className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b-2 border-l-2 border-emerald-400/70" />
      <span className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b-2 border-r-2 border-emerald-400/70" />

      {/* Top Telemetry Header */}
      <div className="flex w-full items-center justify-between px-2 text-[10px] tracking-widest uppercase">
        <span className={isOverdrive ? "text-cyan-300" : "text-emerald-400/75"}>
          {isOverdrive ? "SYS.CORE // OVERDRIVE_SURGE" : "SYS.CORE // WEBGL_3D"}
        </span>
        <span className="flex items-center gap-1.5 text-emerald-400">
          <span
            className={`h-1.5 w-1.5 animate-pulse rounded-full ${
              isOverdrive ? "bg-cyan-400" : "bg-emerald-400"
            }`}
          />
          {isOverdrive ? "SURGE" : "ONLINE"}
        </span>
      </div>

      {/* 3D WebGL Canvas Container */}
      <div
        ref={containerRef}
        className="h-[260px] w-full max-w-[340px] cursor-crosshair sm:h-[360px] sm:max-w-[360px]"
      />

      {/* Bottom Telemetry Caption */}
      <div className="w-full px-2 text-center text-[10px] text-emerald-300/65 sm:text-[11px]">
        [ HOVER OR TAP CORE FOR SHOCKWAVE ]
      </div>
    </div>
  );
}