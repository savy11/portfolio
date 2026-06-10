'use client';

import React, { useEffect, useRef, useState } from 'react';
import Script from 'next/script';

export default function FluidBackground() {
  const canvasRef = useRef(null);
  const [scriptLoaded, setScriptLoaded] = useState(false);

  useEffect(() => {
    if (!scriptLoaded) return;
    const canvas = canvasRef.current;
    if (!canvas || typeof window === 'undefined' || typeof window.WebGLFluid === 'undefined') return;

    try {
      window.WebGLFluid(canvas, {
        IMMEDIATE: true,
        TRIGGER: 'hover',
        AUTO: false, // Turn off automatic splats to keep background clean when idle
        SIM_RESOLUTION: 128,
        DYE_RESOLUTION: 1024,
        CAPTURE_RESOLUTION: 512,
        DENSITY_DISSIPATION: 0.95, // Faster dissipation to keep background clear for readable text
        VELOCITY_DISSIPATION: 0.98, // Smooth velocity decay
        PRESSURE: 0.8,
        PRESSURE_ITERATIONS: 20,
        CURL: 12, // Calmer, elegant swirls
        SPLAT_RADIUS: 0.12, // Smaller splat size
        SPLAT_FORCE: 1200, // Very gentle reaction to pointer movement
        SHADING: false, // Turn off shading for flat, smoke-like organic look
        COLORFUL: true, // Rainbow cycle
        COLOR_UPDATE_SPEED: 0.4, // Slower color shifting
        PAUSED: false,
        BACK_COLOR: { r: 6, g: 9, b: 19 },
        TRANSPARENT: true,
        BLOOM: false, // Disable bloom to eliminate glowing neon halos
        BLOOM_ITERATIONS: 4,
        BLOOM_RESOLUTION: 128,
        BLOOM_INTENSITY: 0.1,
        BLOOM_THRESHOLD: 0.9,
        BLOOM_SOFT_KNEE: 0.7,
        SUNRAYS: false, // Disable sunrays to prevent bright star bursts
        SUNRAYS_RESOLUTION: 128,
        SUNRAYS_WEIGHT: 0.5,
      });

      // Hide custom CSS blobs if WebGL is successful to avoid performance clash
      const blobs = document.querySelector('.blob-container');
      if (blobs) blobs.style.opacity = '0';
    } catch (e) {
      console.error("WebGLFluid initialization failed. Falling back to 2D Canvas particles.", e);
      init2DConstellation(canvas);
    }
  }, [scriptLoaded]);

  function init2DConstellation(canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    const particleCount = 65;
    let mouse = { x: null, y: null, radius: 140 };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    class Particle {
      constructor() {
        this.x = Math.random() * window.innerWidth;
        this.y = Math.random() * window.innerHeight;
        this.vx = (Math.random() - 0.5) * 0.6;
        this.vy = (Math.random() - 0.5) * 0.6;
        this.radius = Math.random() * 2 + 1;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > window.innerWidth) this.vx *= -1;
        if (this.y < 0 || this.y > window.innerHeight) this.vy *= -1;
      }
      draw() {
        const isDark = !document.body.classList.contains('light-theme');
        ctx.fillStyle = isDark ? 'rgba(99, 102, 241, 0.3)' : 'rgba(79, 70, 229, 0.15)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function init2DParticles() {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    }

    function resize2DCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init2DParticles();
    }
    window.addEventListener('resize', resize2DCanvas);
    resize2DCanvas();

    let animationFrameId;
    function render2D() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(p => {
        p.update();
        p.draw();
      });

      const maxDistance = 110;
      const isDark = !document.body.classList.contains('light-theme');
      const lineColor = isDark ? '99, 102, 241' : '79, 70, 229';

      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const dist = Math.hypot(particles[a].x - particles[b].x, particles[a].y - particles[b].y);
          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * 0.14;
            ctx.strokeStyle = `rgba(${lineColor}, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }

        if (mouse.x !== null && mouse.y !== null) {
          const mouseDist = Math.hypot(particles[a].x - mouse.x, particles[a].y - mouse.y);
          if (mouseDist < mouse.radius) {
            const alpha = (1 - mouseDist / mouse.radius) * 0.22;
            ctx.strokeStyle = `rgba(${lineColor}, ${alpha})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }
      animationFrameId = requestAnimationFrame(render2D);
    }
    render2D();

    // Clean up event listeners if components unmount
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', resize2DCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }

  return (
    <>
      <Script 
        src="/js/webgl-fluid.js" 
        strategy="lazyOnload"
        onLoad={() => setScriptLoaded(true)}
      />
      <canvas
        ref={canvasRef}
        id="webgl-canvas"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: -2,
          pointerEvents: 'none',
          opacity: 0.3, // Highly transparent fluid overlay for clean text legibility
          transition: 'opacity 0.4s ease-in-out',
        }}
      />
    </>
  );
}
