import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeNetBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const currentContainer = containerRef.current;
    const width = currentContainer.clientWidth || window.innerWidth;
    const height = currentContainer.clientHeight || window.innerHeight;

    // Create scene
    const scene = new THREE.Scene();

    // Create camera
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 150;

    // Create renderer with alpha to blend with dark CSS background
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    currentContainer.appendChild(renderer.domElement);

    // Particle nodes properties
    const particleCount = 100;
    const positions = new Float32Array(particleCount * 3);
    const velocities: { x: number; y: number; z: number }[] = [];

    // Randomize initial positions and velocity vectors
    for (let i = 0; i < particleCount; i++) {
      // spread in a 3D sphere/box
      positions[i * 3] = (Math.random() - 0.5) * 300;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 300;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 300;

      velocities.push({
        x: (Math.random() - 0.5) * 0.4,
        y: (Math.random() - 0.5) * 0.4,
        z: (Math.random() - 0.5) * 0.4,
      });
    }

    // Geometry & Material for particles
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Custom circular glowing shader particle or styled point
    const pointMaterial = new THREE.PointsMaterial({
      color: 0xf97316, // Tailwind orange-500
      size: 3.5,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true,
    });

    const particleSystem = new THREE.Points(particleGeometry, pointMaterial);
    scene.add(particleSystem);

    // Dynamic Connections Line Geometry
    const lineIndices: number[] = [];
    const maxDistance = 45;

    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0xea580c, // orange-600
      transparent: true,
      opacity: 0.12,
    });

    // Create line container
    let lineSegments = new THREE.LineSegments(new THREE.BufferGeometry(), lineMaterial);
    scene.add(lineSegments);

    // Handle mouse move to attract / push nodes slightly
    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX - window.innerWidth / 2) * 0.05;
      mouseY = (event.clientY - window.innerHeight / 2) * 0.05;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Animation variables
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Rotate whole particles slowly with mouse drag influence
      scene.rotation.y += 0.0007 + (mouseX * 0.0001 - scene.rotation.y) * 0.05;
      scene.rotation.x += 0.0003 + (mouseY * 0.0001 - scene.rotation.x) * 0.05;

      const posAttr = particleGeometry.getAttribute('position') as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;

      // Update particle positions
      for (let i = 0; i < particleCount; i++) {
        // Apply velocity
        arr[i * 3] += velocities[i].x;
        arr[i * 3 + 1] += velocities[i].y;
        arr[i * 3 + 2] += velocities[i].z;

        // Bounce back inside boundaries
        const boundary = 150;
        if (Math.abs(arr[i * 3]) > boundary) velocities[i].x *= -1;
        if (Math.abs(arr[i * 3 + 1]) > boundary) velocities[i].y *= -1;
        if (Math.abs(arr[i * 3 + 2]) > boundary) velocities[i].z *= -1;
      }
      posAttr.needsUpdate = true;

      // Re-calculate closest nodes to draw connection lines
      const linePositions: number[] = [];
      for (let i = 0; i < particleCount; i++) {
        const x1 = arr[i * 3];
        const y1 = arr[i * 3 + 1];
        const z1 = arr[i * 3 + 2];

        for (let j = i + 1; j < particleCount; j++) {
          const x2 = arr[j * 3];
          const y2 = arr[j * 3 + 1];
          const z2 = arr[j * 3 + 2];

          const dx = x1 - x2;
          const dy = y1 - y2;
          const dz = z1 - z2;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist < maxDistance) {
            linePositions.push(x1, y1, z1);
            linePositions.push(x2, y2, z2);
          }
        }
      }

      // Dispose old line geometry and assign new one to save memory
      scene.remove(lineSegments);
      lineSegments.geometry.dispose();

      const lineGeometry = new THREE.BufferGeometry();
      lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
      lineSegments = new THREE.LineSegments(lineGeometry, lineMaterial);
      scene.add(lineSegments);

      renderer.render(scene, camera);
    };

    animate();

    // Handle Resize
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: entryWidth, height: entryHeight } = entry.contentRect;
        const w = entryWidth || currentContainer.clientWidth;
        const h = entryHeight || currentContainer.clientHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(currentContainer);

    // Cleanup on unmount
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      
      // Memory cleanup
      if (currentContainer.contains(renderer.domElement)) {
        currentContainer.removeChild(renderer.domElement);
      }
      particleGeometry.dispose();
      pointMaterial.dispose();
      lineMaterial.dispose();
      lineSegments.geometry.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      id="3d-network-background"
      className="absolute inset-0 w-full h-full pointer-events-none -z-10 overflow-hidden opacity-45"
    />
  );
}
