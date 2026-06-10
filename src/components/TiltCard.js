'use client';

import React, { useRef } from 'react';

export default function TiltCard({ children, className = '' }) {
  const cardRef = useRef(null);

  const handleMouseEnter = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transition = 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s, border-color 0.4s';
    const inner = card.querySelector('.tilt-card-inner');
    if (inner) inner.style.transition = 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)';
  };

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    
    // Mouse coordinates relative to card
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Center points
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Angle coordinates (-7 to 7 degrees range for subtle professional movement)
    const rotateX = ((centerY - y) / centerY) * 7;
    const rotateY = ((x - centerX) / centerX) * 7;
    
    // Assign absolute transform to element style immediately
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`;
    
    // Parallax shift for nested elements
    const inner = card.querySelector('.tilt-card-inner');
    if (inner) {
      inner.style.transform = 'translateZ(20px)';
    }
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;

    card.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s, border-color 0.4s';
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    
    const inner = card.querySelector('.tilt-card-inner');
    if (inner) {
      inner.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
      inner.style.transform = 'translateZ(0px)';
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`tilt-card ${className}`}
    >
      {children}
    </div>
  );
}
