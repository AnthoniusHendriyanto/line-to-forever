import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { Renderer, Camera, Geometry, Program, Mesh } from "ogl";

interface AmbientBokehProps {
  colors?: [string, string, string];
  count?: number;
  baseSize?: number;
  speed?: number;
  className?: string;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace(/^#/, "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const int = parseInt(full, 16);
  return [((int >> 16) & 255) / 255, ((int >> 8) & 255) / 255, (int & 255) / 255];
}

const vertex = /* glsl */ `
  attribute vec3 position;
  attribute vec4 random;
  attribute vec3 color;

  uniform mat4 modelMatrix;
  uniform mat4 viewMatrix;
  uniform mat4 projectionMatrix;
  uniform float uTime;
  uniform float uBaseSize;

  varying vec4 vRandom;
  varying vec3 vColor;

  void main() {
    vRandom = random;
    vColor = color;

    vec3 pos = position * vec3(7.5, 11.0, 5.0);
    vec4 mPos = modelMatrix * vec4(pos, 1.0);
    float t = uTime;
    mPos.x += sin(t * (0.4 + random.z) + 6.28 * random.w) * mix(0.15, 0.85, random.x);
    mPos.y += cos(t * (0.35 + random.y) + 6.28 * random.x) * mix(0.2, 0.9, random.w);

    vec4 mvPos = viewMatrix * mPos;
    gl_PointSize = (uBaseSize * (0.6 + random.x * 0.9)) / max(1.0, -mvPos.z);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const fragment = /* glsl */ `
  precision highp float;

  uniform float uTime;
  varying vec4 vRandom;
  varying vec3 vColor;

  void main() {
    vec2 uv = gl_PointCoord.xy;
    float d = length(uv - vec2(0.5));
    if (d > 0.5) discard;

    float softEdge = smoothstep(0.5, 0.08, d);
    float shimmer = 0.55 + 0.45 * sin(uTime * 1.4 + vRandom.y * 6.28);
    gl_FragColor = vec4(vColor, softEdge * shimmer * 0.42);
  }
`;

export default function AmbientBokeh({
  colors = ["#d8c196", "#8ab096", "#f4ecd8"],
  count = 42,
  baseSize = 180,
  speed = 0.35,
  className = "",
}: AmbientBokehProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const container = containerRef.current;
    if (!container) return;

    // Preflight WebGL availability so jsdom or restricted GPUs fall back silently.
    const probe = document.createElement("canvas");
    const hasWebGL = Boolean(probe.getContext("webgl2") || probe.getContext("webgl"));
    if (!hasWebGL) return;

    let renderer: Renderer;
    try {
      renderer = new Renderer({
        dpr: Math.min(window.devicePixelRatio || 1, 2),
        depth: false,
        alpha: true,
      });
    } catch {
      return;
    }

    const gl = renderer.gl;
    gl.canvas.style.width = "100%";
    gl.canvas.style.height = "100%";
    gl.canvas.style.display = "block";
    container.appendChild(gl.canvas);
    gl.clearColor(0, 0, 0, 0);

    const camera = new Camera(gl, { fov: 22 });
    camera.position.set(0, 0, 18);

    const resize = () => {
      if (!container.clientWidth || !container.clientHeight) return;
      renderer.setSize(container.clientWidth, container.clientHeight);
      camera.perspective({ aspect: gl.canvas.width / Math.max(1, gl.canvas.height) });
    };
    window.addEventListener("resize", resize);
    resize();

    const positions = new Float32Array(count * 3);
    const randoms = new Float32Array(count * 4);
    const colorData = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      positions.set(
        [(Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 1.4],
        i * 3
      );
      randoms.set([Math.random(), Math.random(), Math.random(), Math.random()], i * 4);
      const col = hexToRgb(colors[i % colors.length]);
      colorData.set(col, i * 3);
    }

    const geometry = new Geometry(gl, {
      position: { size: 3, data: positions },
      random: { size: 4, data: randoms },
      color: { size: 3, data: colorData },
    });

    const program = new Program(gl, {
      vertex,
      fragment,
      uniforms: {
        uTime: { value: 0 },
        uBaseSize: { value: baseSize * Math.min(window.devicePixelRatio || 1, 2) },
      },
      transparent: true,
      depthTest: false,
    });

    const mesh = new Mesh(gl, { mode: gl.POINTS, geometry, program });

    let rafId = 0;
    let last = performance.now();
    let elapsed = 0;

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      if (document.hidden) {
        last = now;
        return;
      }
      const dt = Math.min(now - last, 50);
      last = now;
      elapsed += (dt * 0.001) * speed;
      program.uniforms.uTime.value = elapsed;
      mesh.rotation.z = elapsed * 0.04;
      renderer.render({ scene: mesh, camera });
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafId);
      if (container.contains(gl.canvas)) {
        container.removeChild(gl.canvas);
      }
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [reduceMotion, colors, count, baseSize, speed]);

  if (reduceMotion) return null;

  return <div ref={containerRef} className={`pointer-events-none ${className}`} aria-hidden="true" />;
}
