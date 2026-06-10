'use client';

import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

function Particles({ count = 1200 }) {
  const pointsRef = useRef();

  // Generate random points in a sphere shell
  const [positions, speeds, noiseOffsets, colors] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const noiseOffsets = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    
    const colorChoices = [
      { r: 0.388, g: 0.4, b: 0.945 },  // Indigo (#6366f1)
      { r: 0.024, g: 0.714, b: 0.831 }, // Cyan (#06b6d4)
      { r: 0.659, g: 0.333, b: 0.969 }, // Violet (#a855f7)
    ];
    
    for (let i = 0; i < count; i++) {
      // Spherical layout
      const r = 2.0 + Math.random() * 6.5; 
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
      
      speeds[i] = 0.04 + Math.random() * 0.12;
      
      noiseOffsets[i * 3] = Math.random() * 1000;
      noiseOffsets[i * 3 + 1] = Math.random() * 1000;
      noiseOffsets[i * 3 + 2] = Math.random() * 1000;

      // Assign vertex colors
      const choice = colorChoices[Math.floor(Math.random() * colorChoices.length)];
      colors[i * 3] = choice.r;
      colors[i * 3 + 1] = choice.g;
      colors[i * 3 + 2] = choice.b;
    }
    return [positions, speeds, noiseOffsets, colors];
  }, [count]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const positionsArr = pointsRef.current.geometry.attributes.position.array;

    for (let i = 0; i < count; i++) {
      const speed = speeds[i];
      const ox = noiseOffsets[i * 3];
      const oy = noiseOffsets[i * 3 + 1];
      const oz = noiseOffsets[i * 3 + 2];
      
      // Floating Brownian drift
      positionsArr[i * 3] += Math.sin(time * speed + ox) * 0.0015;
      positionsArr[i * 3 + 1] += Math.cos(time * speed + oy) * 0.0015;
      positionsArr[i * 3 + 2] += Math.sin(time * speed + oz) * 0.001;
    }
    
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
    
    // Rotate particle system slowly as a whole
    pointsRef.current.rotation.y = time * 0.025;
    pointsRef.current.rotation.x = time * 0.015;
    
    // Mouse tracking drift
    pointsRef.current.rotation.x += (state.pointer.y * 0.12 - pointsRef.current.rotation.x) * 0.04;
    pointsRef.current.rotation.y += (state.pointer.x * 0.12 - pointsRef.current.rotation.y) * 0.04;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        sizeAttenuation={true}
        vertexColors={true}
        transparent={true}
        opacity={0.3} // Soft particles overlay for legibility
        depthWrite={false}
      />
    </points>
  );
}

export default function ParticleBackground() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="particle-bg-wrapper">
      <Canvas
        camera={{ position: [0, 0, 5], fof: 60 }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: -2,
          pointerEvents: 'none',
        }}
        gl={{ antialias: true, alpha: true }}
      >
        <Particles />
      </Canvas>
    </div>
  );
}
