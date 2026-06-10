'use client';

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function Magnetic({ children, range = 50, strength = 0.3 }) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    
    // Center coordinates of the wrapped element
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    
    // Vector pointing from center to cursor
    const deltaX = clientX - centerX;
    const deltaY = clientY - centerY;
    
    const distance = Math.hypot(deltaX, deltaY);
    
    if (distance < range) {
      // Pull the item towards the mouse with defined strength multiplier
      setPosition({ x: deltaX * strength, y: deltaY * strength });
    } else {
      // Release spring
      setPosition({ x: 0, y: 0 });
    }
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 120, damping: 15, mass: 0.15 }}
      style={{ display: 'inline-block' }}
    >
      {children}
    </motion.div>
  );
}
