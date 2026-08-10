import { useEffect, useRef } from 'react';

const GRID_SPACING = 100;
const MIN_DOT_RADIUS = 1.5; /** original: 0.9 */
const MAX_DOT_RADIUS = 2.5; /** original: 1.9 */
const TWO_PI = Math.PI * 2;

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function smoothstep(edge0, edge1, value) {
  const t = clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function hash2D(x, y) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function fade(t) {
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function valueNoise2D(x, y) {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const x1 = x0 + 1;
  const y1 = y0 + 1;

  const sx = fade(x - x0);
  const sy = fade(y - y0);

  const n00 = hash2D(x0, y0);
  const n10 = hash2D(x1, y0);
  const n01 = hash2D(x0, y1);
  const n11 = hash2D(x1, y1);

  const ix0 = lerp(n00, n10, sx);
  const ix1 = lerp(n01, n11, sx);

  return lerp(ix0, ix1, sy);
}

function fbm(x, y) {
  let amplitude = 0.5;
  let frequency = 1;
  let sum = 0;
  let normalizer = 0;

  for (let i = 0; i < 4; i += 1) {
    sum += amplitude * valueNoise2D(x * frequency, y * frequency);
    normalizer += amplitude;
    amplitude *= 0.5;
    frequency *= 2;
  }

  return sum / normalizer;
}

export default function RippleCanvas() {
  const canvasRef = useRef(null);
  const dotsRef = useRef([]);
  const frameRef = useRef(0);
  const resizeRef = useRef({ width: 0, height: 0, dpr: 1 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return undefined;
    }

    const context = canvas.getContext('2d');
    if (!context) {
      return undefined;
    }

    const buildGrid = (width, height) => {
      const columns = Math.max(1, Math.ceil(width / GRID_SPACING));
      const rows = Math.max(1, Math.ceil(height / GRID_SPACING));
      const dots = [];
      const offsetX = (width - (columns - 1) * GRID_SPACING) * 0.5;
      const offsetY = (height - (rows - 1) * GRID_SPACING) * 0.5;

      for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
          const x = offsetX + column * GRID_SPACING;
          const y = offsetY + row * GRID_SPACING;
          const normalizedX = width > 0 ? x / width : 0;
          const normalizedY = height > 0 ? y / height : 0;
          const distance = Math.hypot(normalizedX - 0.5, normalizedY - 0.5);

          dots.push({
            x,
            y,
            seed: hash2D(column, row),
            phase: hash2D(row, column) * TWO_PI,
            driftAngle: hash2D(column + 17, row + 23) * TWO_PI,
            distance,
          });
        }
      }

      dotsRef.current = dots;
    };

    const resizeCanvas = () => {
      const width = Math.max(1, window.innerWidth);
      const height = Math.max(1, window.innerHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      resizeRef.current = { width, height, dpr };
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildGrid(width, height);
    };

    resizeCanvas();

    const handleResize = () => {
      resizeCanvas();
    };

    window.addEventListener('resize', handleResize, { passive: true });

    let startTime = performance.now();

    const draw = (timestamp) => {
      const { width, height } = resizeRef.current;
      const elapsed = (timestamp - startTime) * 0.001;
      const centerX = width * 0.5;
      const centerY = height * 0.5;
      const pulse = elapsed * 1.15;

      context.clearRect(0, 0, width, height);
      context.fillStyle = '#080808';
      context.fillRect(0, 0, width, height);

      for (const dot of dotsRef.current) {
        const distFromCenter = Math.hypot(dot.x - centerX, dot.y - centerY);
        const radial = 1 - smoothstep(Math.min(width, height) * 0.08, Math.min(width, height) * 0.72, distFromCenter);
        const waveA = Math.sin(dot.distance * 14 - pulse * 2.3 + dot.phase);
        const waveB = Math.sin((dot.x + dot.y) * 0.012 + pulse * 1.6 + dot.phase * 0.5);
        const noise = fbm(dot.x * 0.005 + pulse * 0.06, dot.y * 0.005 - pulse * 0.04);
        const drift = Math.sin(pulse + dot.phase + dot.distance * 8) * 0.5 + 0.5;

        const opacityBase = 0.08 + radial * 0.42 + waveA * 0.12 + waveB * 0.1 + noise * 0.18;
        const opacity = clamp(opacityBase * (0.35 + drift * 0.65), 0.03, 0.92);
        const radius = MIN_DOT_RADIUS + (MAX_DOT_RADIUS - MIN_DOT_RADIUS) * clamp(0.15 + radial * 0.45 + noise * 0.4, 0, 1);
        const driftX = Math.cos(dot.driftAngle + pulse * 0.7) * (noise * 4.5 + waveB * 1.8);
        const driftY = Math.sin(dot.driftAngle + pulse * 0.55) * (noise * 4.5 + waveA * 1.8);
        const alpha = clamp(opacity, 0, 1);

        context.beginPath();
        context.fillStyle = `rgba(232, 220, 196, ${alpha})`;
        context.arc(dot.x + driftX, dot.y + driftY, radius, 0, TWO_PI);
        context.fill();
      }

      frameRef.current = window.requestAnimationFrame(draw);
    };

    frameRef.current = window.requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="RippleCanvas" />;
}
