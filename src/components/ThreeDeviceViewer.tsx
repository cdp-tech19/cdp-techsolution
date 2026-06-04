import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface ThreeDeviceViewerProps {
  deviceType?: 'workstation' | 'network' | 'server' | 'security';
}

export default function ThreeDeviceViewer({ deviceType = 'server' }: ThreeDeviceViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    const currentContainer = containerRef.current;
    const width = currentContainer.clientWidth || 300;
    const height = currentContainer.clientHeight || 300;

    // Create scene
    const scene = new THREE.Scene();

    // Create camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 15;

    // Render configuration with alpha support
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    currentContainer.appendChild(renderer.domElement);

    // Group to hold all 3D components for global rotation
    const systemGroup = new THREE.Group();
    scene.add(systemGroup);

    // Setup materials
    const activeColor = 
      deviceType === 'security' ? 0xef4444 : // Red
      deviceType === 'workstation' ? 0x3b82f6 : // Blue
      deviceType === 'network' ? 0x22c55e : // Green
      0x06b6d4; // Cyan for core servers

    const lineMaterial = new THREE.LineBasicMaterial({
      color: activeColor,
      transparent: true,
      opacity: 0.6,
    });

    const glowMaterial = new THREE.PointsMaterial({
      color: activeColor,
      size: 0.4,
      transparent: true,
      opacity: 0.9,
    });

    // 1. Core Server central cube
    const coreGeometry = new THREE.BoxGeometry(2.5, 2.5, 2.5, 3, 3, 3);
    const coreEdges = new THREE.EdgesGeometry(coreGeometry);
    const coreLine = new THREE.LineSegments(coreEdges, lineMaterial);
    systemGroup.add(coreLine);

    // Inner glowing core sphere
    const sphereGeometry = new THREE.SphereGeometry(1.0, 16, 16);
    const sphereWire = new THREE.EdgesGeometry(sphereGeometry);
    const sphereLine = new THREE.LineSegments(sphereWire, new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.35
    }));
    systemGroup.add(sphereLine);

    // 2. Transmitting outer circles representing communication rings
    const ringSystems: THREE.Line[] = [];
    const ringCount = 3;
    for (let i = 0; i < ringCount; i++) {
      const radius = 3.6 + i * 1.1;
      const points: THREE.Vector3[] = [];
      const segments = 64;
      for (let j = 0; j <= segments; j++) {
        const theta = (j / segments) * Math.PI * 2;
        points.push(new THREE.Vector3(Math.cos(theta) * radius, 0, Math.sin(theta) * radius));
      }
      const ringGeometry = new THREE.BufferGeometry().setFromPoints(points);
      const ring = new THREE.Line(ringGeometry, new THREE.LineBasicMaterial({
        color: activeColor,
        transparent: true,
        opacity: 0.25 - i * 0.05
      }));
      
      // tilt rings slightly differently to create a beautiful orbital look
      ring.rotation.x = (Math.PI / 4) * (i + 1) * 0.3;
      ring.rotation.y = (Math.PI / 8) * (i + 1) * 0.4;
      
      systemGroup.add(ring);
      ringSystems.push(ring);
    }

    // 3. Floating communication packet nodes (orbiters)
    const orbiterCount = 12;
    const orbiterGeometry = new THREE.BufferGeometry();
    const orbiterPositions = new Float32Array(orbiterCount * 3);
    const orbiterSpeeds: number[] = [];
    const orbiterRadii: number[] = [];
    const orbiterAngles: number[] = [];

    for (let i = 0; i < orbiterCount; i++) {
      orbiterRadii.push(3.5 + Math.random() * 3);
      orbiterAngles.push(Math.random() * Math.PI * 2);
      orbiterSpeeds.push((0.005 + Math.random() * 0.01) * (Math.random() > 0.5 ? 1 : -1));

      orbiterPositions[i * 3] = Math.cos(orbiterAngles[i]) * orbiterRadii[i];
      orbiterPositions[i * 3 + 1] = (Math.random() - 0.5) * 2;
      orbiterPositions[i * 3 + 2] = Math.sin(orbiterAngles[i]) * orbiterRadii[i];
    }
    orbiterGeometry.setAttribute('position', new THREE.BufferAttribute(orbiterPositions, 3));
    const orbiters = new THREE.Points(orbiterGeometry, glowMaterial);
    systemGroup.add(orbiters);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(activeColor, 1.5, 40);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    // Interaction variables
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    let targetRotationX = 0;
    let targetRotationY = 0;

    const handleMouseDown = () => {
      isDragging = true;
    };

    const handleMouseMove = (event: MouseEvent) => {
      const deltaMove = {
        x: event.clientX - previousMousePosition.x,
        y: event.clientY - previousMousePosition.y,
      };

      if (isDragging) {
        targetRotationY += deltaMove.x * 0.005;
        targetRotationX += deltaMove.y * 0.005;
      }

      previousMousePosition = {
        x: event.clientX,
        y: event.clientY,
      };
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    // Attach listeners to element inside the DOM
    const canvasElement = renderer.domElement;
    canvasElement.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    // Animation loop
    let animationId: number;
    let thetaMultiplier = 0.003;

    const tick = () => {
      animationId = requestAnimationFrame(tick);

      // Rotate group towards client interaction
      systemGroup.rotation.y += (targetRotationY - systemGroup.rotation.y) * 0.1;
      systemGroup.rotation.x += (targetRotationX - systemGroup.rotation.x) * 0.1;

      // Add gentle idle rotation
      if (!isDragging) {
        targetRotationY += thetaMultiplier;
        targetRotationX += 0.0008;
      }

      // Animate core cube resizing on breath
      const time = Date.now() * 0.0012;
      const breath = 1 + Math.sin(time) * 0.08;
      coreLine.scale.set(breath, breath, breath);
      sphereLine.rotation.y += 0.01;
      sphereLine.rotation.x -= 0.006;

      // Rotate inner sphere in opposition
      sphereLine.scale.set(1 / breath, 1 / breath, 1 / breath);

      // Rotate separate orbital rings
      ringSystems.forEach((ring, index) => {
        ring.rotation.z += 0.002 * (index + 1);
      });

      // Update orbiter particle positions
      const orbPosAttr = orbiterGeometry.getAttribute('position') as THREE.BufferAttribute;
      const orbArr = orbPosAttr.array as Float32Array;
      for (let i = 0; i < orbiterCount; i++) {
        orbiterAngles[i] += orbiterSpeeds[i];
        orbArr[i * 3] = Math.cos(orbiterAngles[i]) * orbiterRadii[i];
        orbArr[i * 3 + 2] = Math.sin(orbiterAngles[i]) * orbiterRadii[i];
      }
      orbPosAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    tick();

    // Resize observer
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width || currentContainer.clientWidth || 300;
        const h = entry.contentRect.height || currentContainer.clientHeight || 300;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(currentContainer);

    // Clean up
    return () => {
      canvasElement.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();

      if (currentContainer.contains(renderer.domElement)) {
        currentContainer.removeChild(renderer.domElement);
      }

      coreGeometry.dispose();
      coreEdges.dispose();
      sphereGeometry.dispose();
      sphereWire.dispose();
      lineMaterial.dispose();
      glowMaterial.dispose();
      orbiterGeometry.dispose();
      ringSystems.forEach(ring => ring.geometry.dispose());
      renderer.dispose();
    };
  }, [deviceType]);

  const categoryLabels = {
    workstation: { title: 'WORKSTATION CORES', code: 'WS-GPU-x86_64', desc: 'Compute Nodes' },
    network: { title: 'U-ROUTING MATRIX', code: 'SWITCH-CATALYST-v9', desc: 'Active Interfaces' },
    server: { title: 'MATRIX SERVERS', code: 'PV-ME5-SAS_ARRAY', desc: 'Fibre SAN Pools' },
    security: { title: 'CCTV RADAR SYSTEMS', code: 'MERAKI-SEC-V5', desc: 'Intrusion Zones' }
  };

  const label = categoryLabels[deviceType];

  return (
    <div 
      className="relative flex flex-col items-center justify-center bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-2xl p-4 transition-all duration-300 hover:border-orange-500/50 hover:bg-gray-900/60 shadow-xl group h-[360px]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 3D Container */}
      <div 
        ref={containerRef} 
        className="w-full h-[220px] cursor-grab active:cursor-grabbing relative overflow-hidden"
      />

      {/* Decorative Technical Status Labels and Guidelines */}
      <div className="w-full flex justify-between items-end mt-2 px-2">
        <div className="flex flex-col">
          <span className="font-mono text-xs text-gray-500 tracking-wider">SECURE ENGINE</span>
          <span className="text-sm font-semibold tracking-wide text-white group-hover:text-orange-400 transition-colors duration-200">
            {label.title}
          </span>
          <span className="font-mono text-[10px] text-gray-400 mt-0.5">{label.desc}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="font-mono text-[10px] text-orange-400 bg-orange-950/40 border border-orange-800/30 px-1.5 py-0.5 rounded uppercase tracking-widest">
            {label.code}
          </span>
          <span className="font-mono text-[10px] text-gray-600 mt-1">
            {isHovered ? '● INTERACTIVE' : '○ TOUCH EXPAND'}
          </span>
        </div>
      </div>

      {/* Grid lines styling corner decoration */}
      <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-gray-700" />
      <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-gray-700" />
      <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-gray-700" />
      <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-gray-700" />
    </div>
  );
}
