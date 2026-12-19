import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export function HeroLeftAmbient3D() {
  const mountRef = useRef(null);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch {
      setWebglReady(false);
      return undefined;
    }

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 640;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    const group = new THREE.Group();
    scene.add(group);

    // 1. Floating 3D Geometric Lattice (subtle Paystack mint & cyan wireframe)
    const icoGeo = new THREE.IcosahedronGeometry(1.75, 1);
    const wireGeo = new THREE.WireframeGeometry(icoGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x3bb75e,
      transparent: true,
      opacity: 0.16
    });
    const lattice = new THREE.LineSegments(wireGeo, wireMat);
    lattice.position.set(-1.35, 1.05, -0.8);
    group.add(lattice);

    // Inner rotating octahedron accent in Paystack Cyan
    const octGeo = new THREE.OctahedronGeometry(0.95, 0);
    const octWire = new THREE.WireframeGeometry(octGeo);
    const octMat = new THREE.LineBasicMaterial({
      color: 0x0ba4db,
      transparent: true,
      opacity: 0.2
    });
    const innerPrism = new THREE.LineSegments(octWire, octMat);
    innerPrism.position.copy(lattice.position);
    group.add(innerPrism);

    // 2. Subtle 3D Particle Wave Plane behind Left Content
    const cols = 16;
    const rows = 12;
    const count = cols * rows;
    const positions = new Float32Array(count * 3);
    const baseCoords = [];
    let idx = 0;

    for (let x = 0; x < cols; x++) {
      for (let z = 0; z < rows; z++) {
        const px = (x - cols / 2) * 0.42;
        const pz = (z - rows / 2) * 0.42;
        positions[idx * 3] = px;
        positions[idx * 3 + 1] = -1.65;
        positions[idx * 3 + 2] = pz - 0.6;
        baseCoords.push({ px, pz });
        idx++;
      }
    }

    const waveGeo = new THREE.BufferGeometry();
    waveGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const waveMat = new THREE.PointsMaterial({
      color: 0x3bb75e,
      size: 0.045,
      transparent: true,
      opacity: 0.34
    });
    const wavePoints = new THREE.Points(waveGeo, waveMat);
    wavePoints.rotation.x = 0.25;
    group.add(wavePoints);

    // Gentle Mouse Parallax
    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerX = nx * 0.35;
      pointerY = ny * 0.25;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 640;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      lattice.rotation.y = t * 0.18;
      lattice.rotation.x = Math.sin(t * 0.25) * 0.22;

      innerPrism.rotation.y = -t * 0.28;
      innerPrism.rotation.z = t * 0.16;

      // Undulating 3D particle wave
      const posAttr = waveGeo.attributes.position;
      for (let i = 0; i < count; i++) {
        const { px, pz } = baseCoords[i];
        const py = -1.65 + Math.sin(px * 0.9 + t * 1.1) * 0.16 + Math.cos(pz * 0.9 + t * 0.9) * 0.14;
        posAttr.setY(i, py);
      }
      posAttr.needsUpdate = true;

      group.rotation.y += (pointerX - group.rotation.y) * 0.04;
      group.rotation.x += (-pointerY - group.rotation.x) * 0.04;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      icoGeo.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      octGeo.dispose();
      octWire.dispose();
      octMat.dispose();
      waveGeo.dispose();
      waveMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (!webglReady) return null;

  return <div ref={mountRef} className="c-hero__left-3d" aria-hidden="true" />;
}
