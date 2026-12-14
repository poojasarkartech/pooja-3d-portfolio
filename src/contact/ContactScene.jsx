import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles, Stars } from "@react-three/drei";
import * as THREE from "three";

/* Glowing digital globe: dotted surface, wireframe grid, atmosphere glow */
function Globe({ still }) {
  const spin = useRef();
  const dots = useMemo(() => {
    const pts = [];
    const n = 900;
    for (let i = 0; i < n; i++) {
      // Fibonacci sphere for an even dot pattern
      const y = 1 - (i / (n - 1)) * 2, r = Math.sqrt(1 - y * y), t = i * 2.39996;
      pts.push(new THREE.Vector3(Math.cos(t) * r, y, Math.sin(t) * r).multiplyScalar(1.62));
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, []);
  useFrame((_, d) => { if (spin.current && !still) spin.current.rotation.y += d * 0.12; });
  return <group rotation={[0.35, 0, -0.18]}>
    <group ref={spin}>
      <mesh><sphereGeometry args={[1.58, 64, 64]} /><meshStandardMaterial color="#0b1a5c" emissive="#1a2f9a" emissiveIntensity={0.55} roughness={0.4} metalness={0.3} /></mesh>
      <mesh><sphereGeometry args={[1.6, 36, 18]} /><meshBasicMaterial color="#4f8bff" wireframe transparent opacity={0.22} /></mesh>
      <points geometry={dots}><pointsMaterial color="#7fd8ff" size={0.035} sizeAttenuation transparent opacity={0.9} /></points>
    </group>
    <mesh scale={1.14}><sphereGeometry args={[1.6, 48, 48]} /><meshBasicMaterial color="#6a4dff" transparent opacity={0.12} side={THREE.BackSide} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
    <mesh scale={1.28}><sphereGeometry args={[1.6, 48, 48]} /><meshBasicMaterial color="#3fb4ff" transparent opacity={0.06} side={THREE.BackSide} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
  </group>;
}

/* Orbit ring with a glowing satellite travelling along it */
function Orbit({ radius, tilt, color, speed, thickness = 0.022, still }) {
  const sat = useRef();
  useFrame((s) => {
    if (!sat.current) return;
    const a = still ? 0.8 : s.clock.elapsedTime * speed;
    sat.current.position.set(Math.cos(a) * radius, Math.sin(a) * radius, 0);
  });
  return <group rotation={tilt}>
    <mesh><torusGeometry args={[radius, thickness, 16, 220]} /><meshBasicMaterial color={color} toneMapped={false} /></mesh>
    <mesh><torusGeometry args={[radius, thickness * 4, 16, 220]} /><meshBasicMaterial color={color} transparent opacity={0.12} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
    <mesh ref={sat}><sphereGeometry args={[0.07, 20, 20]} /><meshBasicMaterial color="#ffffff" toneMapped={false} /></mesh>
  </group>;
}

/* Smooth mouse-follow camera */
function CameraRig({ still }) {
  useFrame((state) => {
    if (still) return;
    const { pointer, camera } = state;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.6, 0.035);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 0.2 + pointer.y * 0.35, 0.035);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function ContactScene({ mobile = false, still = false }) {
  return <Canvas camera={{ position: [0, 0.2, 7], fov: 42 }} dpr={mobile ? [1, 1.25] : [1, 1.6]}
    resize={{ offsetSize: true }} gl={{ antialias: !mobile, alpha: true }} frameloop={still ? "demand" : "always"}>
    <ambientLight intensity={0.35} />
    <pointLight position={[-4, 3, 4]} intensity={40} color="#a24dff" />
    <pointLight position={[4, -1, 4]} intensity={35} color="#3fb4ff" />
    <Stars radius={40} depth={20} count={mobile ? 400 : 1200} factor={2.6} fade speed={still ? 0 : 0.4} />
    <Sparkles count={mobile ? 30 : 90} scale={[8, 6, 4]} size={2.6} speed={still ? 0 : 0.3} color="#9fb6ff" />
    <Sparkles count={mobile ? 15 : 45} scale={[8, 6, 4]} size={3} speed={still ? 0 : 0.25} color="#e07bff" />
    <group position={[0, 0.35, 0]}>
      <Globe still={still} />
      <Orbit radius={2.45} tilt={[1.32, 0.1, 0.08]} color="#d14dff" speed={0.45} thickness={0.03} still={still} />
      <Orbit radius={2.15} tilt={[1.18, -0.35, -0.25]} color="#3fc8ff" speed={-0.3} still={still} />
    </group>
    <CameraRig still={still} />
  </Canvas>;
}
