import { useEffect, useRef } from 'react';
import { Mesh, Program, Renderer, Triangle, Vec2 } from 'ogl';

const VERTEX = /* glsl */ `#version 300 es
in vec2 uv;
in vec2 position;
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}`;

// Domain-warped FBM contour field adapted from motion-studio-spike / UPS deck.
// Smoothly morphs uAccent RGB across every Microsoft IQ pillar and responds gently to pointer parallax.
const FRAGMENT = /* glsl */ `#version 300 es
precision highp float;

uniform float uTime;
uniform vec2 uResolution;
uniform vec3 uPaper;
uniform vec3 uInk;
uniform vec3 uAccent;
uniform float uGlow;
uniform vec2 uMouse;

in vec2 vUv;
out vec4 fragColor;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p *= 2.03;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
  vec2 p = (vUv - 0.5 + uMouse * 0.035) * aspect * 2.15;
  float t = uTime * 0.032;

  vec2 q = vec2(fbm(p + t), fbm(p + vec2(5.2, 1.3) - t * 0.85));
  float n = fbm(p + 1.55 * q);
  float level = n * 15.0;

  float w = fwidth(level);
  float d = abs(fract(level) - 0.5);
  float line = smoothstep(0.5 - w * 1.1, 0.5 - w * 0.15, d);
  float isIndex = 1.0 - step(0.5, mod(floor(level + 0.5), 5.0));
  float idx = smoothstep(0.5 - w * 1.9, 0.5 - w * 0.25, d);

  // Vignette keeping center clean & legible for architectural diagrams
  float centerDist = distance(vUv * aspect, vec2(0.5, 0.48) * aspect);
  float edgeFade = smoothstep(0.18, 0.92, centerDist);

  vec3 col = uPaper;
  col = mix(col, uInk, line * 0.16 * (0.45 + 0.55 * edgeFade) * (1.0 - isIndex) * uGlow);
  col = mix(col, uAccent, idx * 0.34 * (0.35 + 0.65 * edgeFade) * isIndex * uGlow);

  // Soft accent aurora bloom anchored top-right and bottom-left
  float bloomA = smoothstep(0.95, 0.0, distance(vUv * aspect, (vec2(0.84, 0.82) + uMouse * 0.04) * aspect));
  float bloomB = smoothstep(0.90, 0.0, distance(vUv * aspect, (vec2(0.16, 0.20) - uMouse * 0.03) * aspect));
  col = mix(col, uAccent, (bloomA * 0.11 + bloomB * 0.07) * uGlow);

  fragColor = vec4(col, 1.0);
}`;

function hexToRgb01(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const n = parseInt(full, 16);
  if (Number.isNaN(n)) return [0.36, 0.65, 1.0];
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

interface ShaderBackdropProps {
  accentHex: string;
  glow: number;
  paused: boolean;
  frozen?: boolean;
}

/**
 * Color-morphing OGL WebGL2 domain-warped contour backdrop.
 * Smoothly lerps uAccent RGB across every slide transition and pointer tilt,
 * throttled to ~30fps with automatic pause when tab is hidden or motion is off.
 * When `frozen` is true (during camera zoom flights), retains the last rendered
 * WebGL frame on screen without unmounting so 100% of GPU budget serves 120fps zoom.
 */
export function ShaderBackdrop({ accentHex, glow, paused, frozen = false }: ShaderBackdropProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const targetAccentRef = useRef<[number, number, number]>(hexToRgb01(accentHex));
  const targetGlowRef = useRef<number>(glow);
  const targetMouseRef = useRef<[number, number]>([0, 0]);
  const frozenRef = useRef<boolean>(frozen);

  targetAccentRef.current = hexToRgb01(accentHex);
  targetGlowRef.current = glow;
  frozenRef.current = frozen;

  useEffect(() => {
    const host = hostRef.current;
    if (!host || paused) return;

    let renderer: Renderer;
    try {
      renderer = new Renderer({
        dpr: Math.min(window.devicePixelRatio || 1, 1.2) * 0.85,
        depth: false,
        antialias: false,
        alpha: false,
      });
    } catch {
      return;
    }

    const gl = renderer.gl;
    if (!renderer.isWebgl2) {
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return;
    }

    gl.canvas.style.cssText = 'display:block;width:100%;height:100%;opacity:0.92;';
    host.appendChild(gl.canvas);

    const curAccent: [number, number, number] = [...targetAccentRef.current];
    const curMouse: [number, number] = [0, 0];
    const geometry = new Triangle(gl);
    const program = new Program(gl, {
      vertex: VERTEX,
      fragment: FRAGMENT,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: new Vec2(1920, 1080) },
        uPaper: { value: hexToRgb01('#070913') },
        uInk: { value: hexToRgb01('#40518A') },
        uAccent: { value: [...curAccent] },
        uGlow: { value: targetGlowRef.current },
        uMouse: { value: new Vec2(0, 0) },
      },
    });
    const mesh = new Mesh(gl, { geometry, program });

    const resize = () => {
      // Use unscaled stage layout dimensions (1920x1080), never getBoundingClientRect() which is pre-scaled by #stage transform
      const width = host.clientWidth || 1920;
      const height = host.clientHeight || 1080;
      renderer.setSize(width, height);
      gl.canvas.style.width = '100%';
      gl.canvas.style.height = '100%';
      program.uniforms.uResolution.value.set(gl.canvas.width, gl.canvas.height);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      targetMouseRef.current = [nx, -ny];
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let raf = 0;
    let last = 0;
    const loop = (time: number) => {
      raf = requestAnimationFrame(loop);
      if (document.hidden || frozenRef.current || time - last < 33) return;
      last = time;

      // Exponential smoothing for color morph, glow intensity, and pointer parallax
      const ta = targetAccentRef.current;
      curAccent[0] += (ta[0] - curAccent[0]) * 0.065;
      curAccent[1] += (ta[1] - curAccent[1]) * 0.065;
      curAccent[2] += (ta[2] - curAccent[2]) * 0.065;
      program.uniforms.uAccent.value = curAccent;

      program.uniforms.uGlow.value += (targetGlowRef.current - program.uniforms.uGlow.value) * 0.08;

      curMouse[0] += (targetMouseRef.current[0] - curMouse[0]) * 0.06;
      curMouse[1] += (targetMouseRef.current[1] - curMouse[1]) * 0.06;
      program.uniforms.uMouse.value.set(curMouse[0], curMouse[1]);

      program.uniforms.uTime.value = time * 0.001;
      renderer.render({ scene: mesh });
    };

    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointerMove);
      ro.disconnect();
      program.remove();
      geometry.remove();
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      gl.canvas.remove();
    };
  }, [paused]);

  return <div ref={hostRef} className="shader-backdrop" aria-hidden="true" />;
}
