'use client';

import React, { useEffect, useRef } from 'react';

export default function FooterShader() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) {
      console.warn("WebGL not supported for footer background shader.");
      return;
    }

    // 1. Vertex Shader (Full-screen quad)
    const vsSource = `
      attribute vec2 position;
      varying vec2 v_uv;
      void main() {
        v_uv = position * 0.5 + 0.5;
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `;

    // 2. Fragment Shader (Plasma fluid noise)
    const fsSource = `
      precision mediump float;
      uniform float u_time;
      uniform vec2 u_resolution;
      varying vec2 v_uv;

      void main() {
        vec2 uv = gl_FragCoord.xy / u_resolution.xy;
        float t = u_time * 0.12;

        // Plasma wave structures
        float w1 = sin(v_uv.x * 3.5 + t) * cos(v_uv.y * 2.8 - t);
        float w2 = cos(v_uv.y * 4.2 + t * 0.7) * sin(v_uv.x * 2.1 + t * 1.1);
        float w3 = sin((v_uv.x + v_uv.y) * 2.5 + t * 1.3);

        float mixFactor = clamp((w1 + w2 + w3) / 3.0 * 0.5 + 0.5, 0.0, 1.0);

        // Color definitions
        vec3 colBg = vec3(0.024, 0.035, 0.075);  // Deep charcoal blue (#060913)
        vec3 colInd = vec3(0.388, 0.400, 0.945); // Indigo (#6366f1)
        vec3 colVio = vec3(0.659, 0.333, 0.969); // Violet (#a855f7)
        vec3 colCya = vec3(0.024, 0.714, 0.831); // Cyan (#06b6d4)

        // Fluid gradient blending
        vec3 grad1 = mix(colBg, colInd, mixFactor);
        vec3 grad2 = mix(colVio, colCya, sin(t * 0.5) * 0.5 + 0.5);
        vec3 finalColor = mix(grad1, grad2, mixFactor * 0.45);

        gl_FragColor = vec4(finalColor, 1.0);
      }
    `;

    // Shader compiler helper
    function compileShader(source, type) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error("Shader compiling error:", gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    }

    const vertexShader = compileShader(vsSource, gl.VERTEX_SHADER);
    const fragmentShader = compileShader(fsSource, gl.FRAGMENT_SHADER);
    if (!vertexShader || !fragmentShader) return;

    // Link program
    const program = gl.createProgram();
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("Shader linking error:", gl.getProgramInfoLog(program));
      return;
    }

    // Set up full screen quad geometry (2 triangles)
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    const positions = new Float32Array([
      -1, -1,
       1, -1,
      -1,  1,
      -1,  1,
       1, -1,
       1,  1,
    ]);
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);

    const positionLocation = gl.getAttribLocation(program, "position");
    const timeLocation = gl.getUniformLocation(program, "u_time");
    const resolutionLocation = gl.getUniformLocation(program, "u_resolution");

    // Resize handler
    function resizeCanvas() {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
      }
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    let animationFrameId;
    const startTime = Date.now();

    function render() {
      resizeCanvas();

      gl.clearColor(0.024, 0.035, 0.075, 1.0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.useProgram(program);

      // Bind buffer
      gl.enableVertexAttribArray(positionLocation);
      gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
      gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

      // Set uniforms
      const elapsedSeconds = (Date.now() - startTime) / 1000.0;
      gl.uniform1f(timeLocation, elapsedSeconds);
      gl.uniform2f(resolutionLocation, canvas.width, canvas.height);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      animationFrameId = requestAnimationFrame(render);
    }

    render();

    // Clean up
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      gl.deleteBuffer(positionBuffer);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="footer-shader-canvas"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
        opacity: 0.8,
      }}
    />
  );
}
