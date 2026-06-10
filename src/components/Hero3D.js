'use client';

import React, { useRef, useMemo, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { motion } from 'framer-motion';

function Globe() {
  const groupRef = useRef();
  
  // Generate random data points on the sphere surface
  const pointCount = 380;
  const positions = useMemo(() => {
    const arr = new Float32Array(pointCount * 3);
    for (let i = 0; i < pointCount; i++) {
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = Math.random() * Math.PI * 2;
      const r = 1.51; // slightly larger than the grid sphere radius
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [pointCount]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (groupRef.current) {
      // Gentle constant rotation
      groupRef.current.rotation.y = time * 0.1;
      groupRef.current.rotation.x = time * 0.03;
      // Elegant floating movement
      groupRef.current.position.y = Math.sin(time * 0.5) * 0.08;
      // Mouse interaction tilt
      groupRef.current.rotation.x += (state.pointer.y * 0.3 - groupRef.current.rotation.x) * 0.05;
      groupRef.current.rotation.y += (state.pointer.x * 0.3 - groupRef.current.rotation.y) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {/* 1. Inner semi-translucent solid sphere core */}
      <mesh>
        <sphereGeometry args={[1.44, 48, 48]} />
        <meshPhysicalMaterial
          color="#0d0f2b"
          roughness={0.25}
          metalness={0.15}
          transmission={0.45}
          thickness={0.6}
        />
      </mesh>

      {/* 2. Outer grid lines representing latitude & longitude */}
      <mesh>
        <sphereGeometry args={[1.5, 28, 20]} />
        <meshBasicMaterial
          color="#6366f1"
          wireframe={true}
          transparent={true}
          opacity={0.25}
        />
      </mesh>

      {/* 3. Surface city nodes / data connections */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          color="#06b6d4"
          transparent={true}
          opacity={0.8}
          sizeAttenuation={true}
        />
      </points>

      {/* 4. A thin orbit ring representing data transmission/satellites */}
      <mesh rotation={[Math.PI / 3, 0, 0]}>
        <ringGeometry args={[1.85, 1.865, 64]} />
        <meshBasicMaterial color="#a855f7" side={2} transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

export default function Hero3D() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="hero-3d-placeholder">
        <div className="shimmer-orb"></div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.4, ease: 'easeOut', delay: 0.35 }}
      className="hero-3d-container"
    >
      <Canvas
        camera={{ position: [0, 0, 5.0], fov: 60 }}
        style={{ width: '100%', height: '100%' }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        {/* Lights highlighting core depth */}
        <directionalLight position={[4, 5, 3]} intensity={1.8} color="#ffffff" />
        <pointLight position={[-6, -4, -5]} intensity={1.2} color="#06b6d4" />
        <pointLight position={[6, -4, 5]} intensity={1.2} color="#a855f7" />

        <Suspense fallback={null}>
          <Globe />
        </Suspense>

        {/* Orbit control configuration */}
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      </Canvas>
    </motion.div>
  );
}
