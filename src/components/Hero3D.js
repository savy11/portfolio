'use client';

import React, { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, MeshDistortMaterial } from '@react-three/drei';
import { motion } from 'framer-motion';

function MorphingShape() {
  const meshRef = useRef();
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      // Gentle floating animation
      meshRef.current.position.y = Math.sin(time * 0.8) * 0.12;
      // Mouse-linked rotation tilt
      meshRef.current.rotation.x = state.pointer.y * 0.4 + time * 0.15;
      meshRef.current.rotation.y = state.pointer.x * 0.4 + time * 0.2;
    }
  });

  return (
    <mesh ref={meshRef} scale={1.2}>
      <torusKnotGeometry args={[1, 0.35, 160, 24]} />
      {/* 3D Glassmorphic Distorting Material */}
      <MeshDistortMaterial
        color="#6366f1"
        attach="material"
        distort={0.25} // Liquid-like organic morphing
        speed={1.5}
        roughness={0.1}
        metalness={0.15}
        clearcoat={1.0}
        clearcoatRoughness={0.05}
        transmission={0.9} // Glassy transparency
        thickness={1.2} // Refractive thickness
      />
    </mesh>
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
        {/* Lights highlighting the glass edges */}
        <directionalLight position={[4, 5, 3]} intensity={1.8} color="#ffffff" />
        <pointLight position={[-6, -4, -5]} intensity={1.2} color="#06b6d4" />
        <pointLight position={[6, -4, 5]} intensity={1.2} color="#a855f7" />
        
        <Suspense fallback={null}>
          <MorphingShape />
        </Suspense>
        
        {/* Enable soft orbit adjustment on drag but disable scroll zoom */}
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      </Canvas>
    </motion.div>
  );
}
