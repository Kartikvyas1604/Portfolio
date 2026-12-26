import { useEffect, useRef } from "react";
import * as THREE from "three";
import { prefersReducedMotion } from "@/lib/motion";

const BANNER_VERTEX = `
  uniform float uTime;
  uniform vec2 uMouse;
  varying vec2 vUv;
  varying float vElevation;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float d = distance(uv, uMouse);
    float ripple = exp(-d * 4.5) * 0.28;

    float wave1 = sin(pos.x * 1.45 + uTime * 0.75) * cos(pos.y * 1.85 + uTime * 0.55) * 0.22;
    float wave2 = sin(pos.x * 2.8 - uTime * 0.5) * 0.09;
    float elev = wave1 + wave2 + ripple;

    pos.z += elev;
    vElevation = elev;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const BANNER_FRAGMENT = `
  uniform float uDark;
  varying vec2 vUv;
  varying float vElevation;

  void main() {
    float ridge = smoothstep(-0.22, 0.32, vElevation);

    // Dark theme: deep charcoal -> slate -> subtle silver/emerald ridge
    vec3 darkLow = vec3(0.045, 0.048, 0.06);
    vec3 darkMid = vec3(0.11, 0.13, 0.16);
    vec3 darkHigh = vec3(0.28, 0.52, 0.48);

    // Light theme: warm stone -> slate mist -> subtle sage/ink ridge
    vec3 lightLow = vec3(0.92, 0.91, 0.89);
    vec3 lightMid = vec3(0.80, 0.82, 0.84);
    vec3 lightHigh = vec3(0.18, 0.38, 0.35);

    vec3 low = mix(lightLow, darkLow, uDark);
    vec3 mid = mix(lightMid, darkMid, uDark);
    vec3 high = mix(lightHigh, darkHigh, uDark);

    vec3 col = mix(low, mid, smoothstep(0.0, 0.65, ridge));
    col = mix(col, high, smoothstep(0.55, 1.0, ridge) * 0.65);

    // Soft vignette toward edges
    float edge = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
    col = mix(low, col, 0.45 + 0.55 * edge);

    gl_FragColor = vec4(col, 1.0);
  }
`;

interface ThreeBannerProps {
  isDark: boolean;
}

export function ThreeBanner({ isDark }: ThreeBannerProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const darkUniformRef = useRef<{ value: number }>({ value: isDark ? 1 : 0 });

  useEffect(() => {
    darkUniformRef.current.value = isDark ? 1 : 0;
  }, [isDark]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reduced = prefersReducedMotion();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 760;
    const height = container.clientHeight || 192;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 50);
    camera.position.set(0, -1.35, 3.35);
    camera.lookAt(0, 0.1, 0);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const planeGeo = new THREE.PlaneGeometry(8.5, 4.2, 96, 48);
    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uDark: darkUniformRef.current,
    };

    const planeMat = new THREE.ShaderMaterial({
      vertexShader: BANNER_VERTEX,
      fragmentShader: BANNER_FRAGMENT,
      uniforms,
    });
    const mesh = new THREE.Mesh(planeGeo, planeMat);
    mesh.rotation.x = -0.35;
    scene.add(mesh);

    // Subtle wireframe topography overlay
    const wireMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#94A3B8"),
      wireframe: true,
      transparent: true,
      opacity: 0.08,
    });
    const wireMesh = new THREE.Mesh(planeGeo, wireMat);
    wireMesh.rotation.x = -0.35;
    wireMesh.position.z = 0.015;
    scene.add(wireMesh);

    const mouseTarget = { x: 0.5, y: 0.5 };

    const handleMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseTarget.x = (e.clientX - rect.left) / Math.max(rect.width, 1);
      mouseTarget.y = 1 - (e.clientY - rect.top) / Math.max(rect.height, 1);
    };

    const handleResize = () => {
      const w = container.clientWidth || 760;
      const h = container.clientHeight || 192;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    container.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("resize", handleResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const renderLoop = () => {
      uniforms.uTime.value = clock.getElapsedTime();
      uniforms.uMouse.value.x += (mouseTarget.x - uniforms.uMouse.value.x) * 0.06;
      uniforms.uMouse.value.y += (mouseTarget.y - uniforms.uMouse.value.y) * 0.06;

      renderer.render(scene, camera);

      if (!reduced) {
        rafId = requestAnimationFrame(renderLoop);
      }
    };

    renderLoop();

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener("mousemove", handleMove);
      window.removeEventListener("resize", handleResize);
      planeGeo.dispose();
      planeMat.dispose();
      wireMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="h-28 w-full overflow-hidden rounded-xl border border-border/80 sm:h-44"
    />
  );
}
