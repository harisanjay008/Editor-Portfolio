import React, { useRef, useEffect } from 'react';

const lerp = (a, b, t) => a + (b - a) * t;

const MagicRings = ({
  color = '#fc42ff',
  colorTwo = '#42fcff',
  ringCount = 6,
  speed = 1,
  attenuation = 10,
  lineThickness = 2,
  baseRadius = 0.35,
  radiusStep = 0.1,
  scaleRate = 0.1,
  opacity = 1,
  blur = 0,
  noiseAmount = 0.1,
  rotation = 0,
  ringGap = 1.5,
  fadeIn = 0.7,
  fadeOut = 0.5,
  followMouse = false,
  mouseInfluence = 0.2,
  hoverScale = 1.2,
  parallax = 0.05,
  clickBurst = false,
  width = 600,
  height = 400,
}) => {
  const canvasRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const anim = useRef({ t: 0, scale: 1 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let running = true;
    let lastTime = performance.now();

    const draw = (t) => {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      anim.current.t += speed * 0.01;
      for (let i = 0; i < ringCount; i++) {
        const prog = i / ringCount;
        const angle = anim.current.t * (1 + prog * attenuation) + rotation;
        const rad = (baseRadius + i * radiusStep) * Math.min(width, height) * 0.5 * (1 + Math.sin(angle) * scaleRate);
        const alpha = opacity * lerp(fadeIn, fadeOut, prog);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.filter = blur ? `blur(${blur}px)` : 'none';
        ctx.beginPath();
        for (let a = 0; a < Math.PI * 2; a += 0.01) {
          const noise = Math.sin(a * 3 + angle) * noiseAmount * rad;
          const x = cx + Math.cos(a) * (rad + noise);
          const y = cy + Math.sin(a) * (rad + noise);
          if (a === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        const grad = ctx.createLinearGradient(cx - rad, cy, cx + rad, cy);
        grad.addColorStop(0, color);
        grad.addColorStop(1, colorTwo);
        ctx.strokeStyle = grad;
        ctx.lineWidth = lineThickness;
        ctx.shadowColor = color;
        ctx.shadowBlur = 16;
        ctx.stroke();
        ctx.restore();
      }
    };

    const animate = (now) => {
      if (!running) return;
      draw(now);
      requestAnimationFrame(animate);
    };
    animate();
    return () => { running = false; };
  }, [color, colorTwo, ringCount, speed, attenuation, lineThickness, baseRadius, radiusStep, scaleRate, opacity, blur, noiseAmount, rotation, ringGap, fadeIn, fadeOut, width, height]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0 }}
    />
  );
};

export default MagicRings;
