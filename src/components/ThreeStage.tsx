import { useEffect, useRef } from "react";
import * as THREE from "three";
import { prefersReducedMotion } from "@/lib/motion";

const SCULPTURE_VERTEX_SHADER = `
  uniform float uTime;
  uniform float uMorph;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vWave;

  void main() {
    float wave = sin(position.x * 2.2 + uTime * 0.75) * cos(position.y * 2.0 - uTime * 0.6) * 0.045 * uMorph;
    vWave = wave;
    vec3 displaced = position + normal * wave;
    vec4 worldPos = modelMatrix * vec4(displaced, 1.0);
    vWorldPos = worldPos.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const SCULPTURE_FRAGMENT_SHADER = `
  uniform vec3 uCoreColor;
  uniform vec3 uMidColor;
  uniform vec3 uRimColor;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vWave;

  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    vec3 n = normalize(vNormal);

    float fresnel = pow(1.0 - max(dot(n, viewDir), 0.0), 3.1);
    float studioLight = max(dot(n, normalize(vec3(0.6, 0.8, 0.5))), 0.0);

    vec3 color = mix(uCoreColor, uMidColor, studioLight * 0.65);
    color = mix(color, uRimColor, fresnel * 0.88 + smoothstep(0.0, 0.04, vWave) * 0.14);

    float alpha = 0.78 + fresnel * 0.2;
    gl_FragColor = vec4(color, alpha);
  }
`;

const DUST_VERTEX_SHADER = `
  attribute float aSize;
  varying float vFade;
  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vFade = clamp(1.0 - (-mvPos.z / 16.0), 0.15, 0.85);
    gl_PointSize = aSize * (180.0 / max(-mvPos.z, 1.0));
    gl_Position = projectionMatrix * mvPos;
  }
`;

const DUST_FRAGMENT_SHADER = `
  uniform vec3 uColor;
  varying float vFade;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.08, d) * vFade * 0.45;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

export function ThreeStage() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reduced = prefersReducedMotion();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 7.8);

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const rig = new THREE.Group();
    const isDesktop = window.innerWidth >= 1024;
    rig.position.set(isDesktop ? 2.45 : 0, isDesktop ? 0.05 : 0.35, -0.4);
    scene.add(rig);

    // Sculptural Torus-Knot Manifold
    const knotGeo = new THREE.TorusKnotGeometry(1.22, 0.34, 200, 32, 2, 3);
    const knotUniforms = {
      uTime: { value: 0 },
      uMorph: { value: 1.0 },
      uCoreColor: { value: new THREE.Color("#0F1116") },
      uMidColor: { value: new THREE.Color("#272B36") },
      uRimColor: { value: new THREE.Color("#BAE6FD") },
    };
    const knotMat = new THREE.ShaderMaterial({
      vertexShader: SCULPTURE_VERTEX_SHADER,
      fragmentShader: SCULPTURE_FRAGMENT_SHADER,
      uniforms: knotUniforms,
      transparent: true,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    rig.add(knotMesh);

    // Architectural Hairline Wireframe Cage
    const cageGeo = new THREE.IcosahedronGeometry(2.38, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#E4E4E7"),
      wireframe: true,
      transparent: true,
      opacity: 0.06,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    rig.add(cageMesh);

    // Two Precision Gyro Rings
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.65, 0.005, 8, 140),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color("#94A3B8"),
        transparent: true,
        opacity: 0.22,
      })
    );
    ring1.rotation.set(1.18, 0.3, 0);
    rig.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(3.05, 0.004, 8, 140),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color("#38BDF8"),
        transparent: true,
        opacity: 0.16,
      })
    );
    ring2.rotation.set(-0.7, 0.95, 0);
    rig.add(ring2);

    // Subtle Starfield Dust
    const count = 180;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 22;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 3;
      sizes[i] = Math.random() * 1.8 + 0.7;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    dustGeo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    const dustMat = new THREE.ShaderMaterial({
      vertexShader: DUST_VERTEX_SHADER,
      fragmentShader: DUST_FRAGMENT_SHADER,
      uniforms: { uColor: { value: new THREE.Color("#E2E8F0") } },
      transparent: true,
      depthWrite: false,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    const pointer = { tx: 0, ty: 0, x: 0, y: 0 };
    let scrollTarget = 0;
    let scrollSmooth = 0;

    const onMouseMove = (e: MouseEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onScroll = () => {
      const max = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollTarget = Math.min(Math.max(window.scrollY / max, 0), 1);
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    onScroll();

    const clock = new THREE.Clock();
    let rafId = 0;

    const tick = () => {
      const t = clock.getElapsedTime();
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;
      scrollSmooth += (scrollTarget - scrollSmooth) * 0.055;

      knotUniforms.uTime.value = t;
      knotUniforms.uMorph.value = 0.85 + Math.sin(scrollSmooth * Math.PI) * 0.7;

      const wide = window.innerWidth >= 1024;
      rig.position.x = (wide ? 2.45 - scrollSmooth * 4.5 : 0) + pointer.x * 0.2;
      rig.position.y = (wide ? 0.05 - scrollSmooth * 0.35 : 0.35 - scrollSmooth * 0.5) + pointer.y * 0.14;
      rig.position.z = -0.4 - scrollSmooth * 1.8;

      knotMesh.rotation.y = t * 0.16 + scrollSmooth * Math.PI * 1.35;
      knotMesh.rotation.x = t * 0.09 + pointer.y * 0.22;

      cageMesh.rotation.y = -t * 0.06;
      cageMesh.rotation.z = t * 0.04;

      ring1.rotation.z += 0.0014;
      ring2.rotation.z -= 0.0011;

      dust.rotation.y = t * 0.015 + scrollSmooth * 0.18;

      camera.position.x = pointer.x * 0.14;
      camera.position.y = pointer.y * 0.1;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);

      if (!reduced) {
        rafId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material?.dispose();
          }
        }
      });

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
      className="pointer-events-none fixed inset-0 z-0 opacity-65 dark:opacity-80"
    />
  );
}
