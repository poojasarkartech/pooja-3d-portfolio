import React, { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Lightformer, RoundedBox, Sparkles, Stars } from "@react-three/drei";
import * as THREE from "three";

/* ---------- shared glossy "toy" material ---------- */
function Gloss({ color, emissive = "#000000", emissiveIntensity = 0, ...rest }) {
  return <meshPhysicalMaterial color={color} roughness={0.18} metalness={0.05} clearcoat={1}
    clearcoatRoughness={0.08} emissive={emissive} emissiveIntensity={emissiveIntensity} {...rest} />;
}

/* ---------- shapes ---------- */
function starShape(outer = 0.5, inner = 0.22, points = 5) {
  const s = new THREE.Shape();
  for (let i = 0; i <= points * 2; i++) {
    const r = i % 2 ? inner : outer;
    const a = (i / (points * 2)) * Math.PI * 2 + Math.PI / 2;
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    i ? s.lineTo(x, y) : s.moveTo(x, y);
  }
  return s;
}
function heartShape() {
  const s = new THREE.Shape();
  s.moveTo(0, -0.45);
  s.bezierCurveTo(-0.15, -0.3, -0.55, -0.05, -0.55, 0.2);
  s.bezierCurveTo(-0.55, 0.45, -0.3, 0.55, -0.15, 0.5);
  s.bezierCurveTo(-0.05, 0.47, 0, 0.4, 0, 0.32);
  s.bezierCurveTo(0, 0.4, 0.05, 0.47, 0.15, 0.5);
  s.bezierCurveTo(0.3, 0.55, 0.55, 0.45, 0.55, 0.2);
  s.bezierCurveTo(0.55, -0.05, 0.15, -0.3, 0, -0.45);
  return s;
}
function triShape() {
  const s = new THREE.Shape();
  s.moveTo(-0.22, -0.28); s.lineTo(0.3, 0); s.lineTo(-0.22, 0.28); s.closePath();
  return s;
}
const bevel = { depth: 0.18, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.06, bevelSegments: 6, curveSegments: 24 };

function Star({ color = "#ffd23f", ...p }) {
  const shape = useMemo(() => starShape(), []);
  return <mesh {...p}><extrudeGeometry args={[shape, bevel]} /><Gloss color={color} emissive="#7a5a00" emissiveIntensity={0.25} /></mesh>;
}
function Heart({ color = "#ff4fd8", ...p }) {
  const shape = useMemo(() => heartShape(), []);
  return <mesh {...p}><extrudeGeometry args={[shape, { ...bevel, depth: 0.25 }]} /><Gloss color={color} /></mesh>;
}
function Bulb(p) {
  return <group {...p}>
    <mesh position={[0, 0.25, 0]}><sphereGeometry args={[0.55, 48, 48]} /><Gloss color="#fff06a" emissive="#ffe14a" emissiveIntensity={0.55} /></mesh>
    <mesh position={[0, -0.38, 0]}><cylinderGeometry args={[0.26, 0.22, 0.38, 32]} /><meshPhysicalMaterial color="#9aa0b8" metalness={0.9} roughness={0.2} /></mesh>
  </group>;
}
function Database(p) {
  return <group {...p}>
    {[0.42, 0, -0.42].map((y, i) => <group key={i} position={[0, y, 0]}>
      <mesh><cylinderGeometry args={[0.6, 0.6, 0.34, 48]} /><Gloss color="#4fe3ff" /></mesh>
      <mesh position={[0, -0.19, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.6, 0.035, 12, 64]} /><Gloss color="#ffffff" /></mesh>
    </group>)}
  </group>;
}
function Doc(p) {
  return <group {...p}>
    <RoundedBox args={[1.05, 1.35, 0.08]} radius={0.04}><Gloss color="#e9e6f5" /></RoundedBox>
    <mesh position={[-0.12, 0.48, 0.05]}><boxGeometry args={[0.6, 0.08, 0.02]} /><meshStandardMaterial color="#8f4dff" /></mesh>
    {[0.25, 0.08, -0.09, -0.26].map((y, i) => <mesh key={i} position={[0, y, 0.05]}><boxGeometry args={[0.75, 0.06, 0.02]} /><meshStandardMaterial color="#a9a6bd" /></mesh>)}
    <RoundedBox args={[0.6, 0.3, 0.16]} radius={0.07} position={[0.05, -0.55, 0.12]}><Gloss color="#d63cff" /></RoundedBox>
  </group>;
}
function Magnifier(p) {
  return <group {...p}>
    <mesh><torusGeometry args={[0.42, 0.11, 24, 64]} /><Gloss color="#7b3bff" /></mesh>
    <mesh><circleGeometry args={[0.38, 48]} /><meshPhysicalMaterial color="#9fd8ff" transparent opacity={0.35} roughness={0} transmission={0.5} /></mesh>
    <mesh position={[0.48, -0.48, 0]} rotation={[0, 0, Math.PI / 4]}><capsuleGeometry args={[0.09, 0.45, 8, 16]} /><Gloss color="#c13cff" /></mesh>
  </group>;
}
function Chat(p) {
  return <group {...p}>
    <RoundedBox args={[1.25, 0.85, 0.3]} radius={0.18} smoothness={6}><Gloss color="#d93bff" /></RoundedBox>
    <mesh position={[-0.35, -0.5, 0]} rotation={[0, 0, 0.6]}><coneGeometry args={[0.14, 0.3, 3]} /><Gloss color="#d93bff" /></mesh>
    {[-0.3, 0, 0.3].map(x => <mesh key={x} position={[x, 0, 0.17]}><sphereGeometry args={[0.08, 24, 24]} /><Gloss color="#ffffff" /></mesh>)}
  </group>;
}
function Play(p) {
  const tri = useMemo(() => triShape(), []);
  return <group {...p}>
    <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.85, 0.85, 0.28, 64]} /><Gloss color="#7a2cff" /></mesh>
    <mesh position={[0.04, 0, 0.1]} scale={1.5}><extrudeGeometry args={[tri, { ...bevel, depth: 0.06, bevelSize: 0.03, bevelThickness: 0.03 }]} /><Gloss color="#f4f0ff" /></mesh>
  </group>;
}
function Cube({ color, size = 0.8, ...p }) {
  return <RoundedBox args={[size, size, size]} radius={size * 0.18} smoothness={5} {...p}><Gloss color={color} /></RoundedBox>;
}
function Braces({ color = "#8b3dff", ...p }) {
  // a chunky "{ }" made from tubes along curly paths
  const geo = useMemo(() => {
    const pts = [[0.25, 0.75], [0.05, 0.68], [0, 0.45], [0, 0.15], [-0.08, 0.03], [-0.2, 0], [-0.08, -0.03], [0, -0.15], [0, -0.45], [0.05, -0.68], [0.25, -0.75]]
      .map(([x, y]) => new THREE.Vector3(x, y, 0));
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, 0.085, 16, false);
  }, []);
  return <group {...p}>
    {[-1, 1].map(sd => <mesh key={sd} geometry={geo} position={[sd * 0.38, 0, 0]} scale={[-sd, 1, 1]}><Gloss color={color} /></mesh>)}
  </group>;
}
function CodeTag({ color = "#4fe3ff", ...p }) {
  return <group {...p}>
    {[-1, 1].map(s => <group key={s} position={[s * 0.55, 0, 0]} scale={[s, 1, 1]}>
      <mesh position={[-0.1, 0.17, 0]} rotation={[0, 0, Math.PI / 4]}><capsuleGeometry args={[0.08, 0.42, 8, 16]} /><Gloss color={color} /></mesh>
      <mesh position={[-0.1, -0.17, 0]} rotation={[0, 0, -Math.PI / 4]}><capsuleGeometry args={[0.08, 0.42, 8, 16]} /><Gloss color={color} /></mesh>
    </group>)}
    <mesh rotation={[0, 0, -0.35]}><capsuleGeometry args={[0.08, 0.75, 8, 16]} /><Gloss color={color} /></mesh>
  </group>;
}

/* ---------- particle "AI brain" ---------- */
function Brain({ position, scale }) {
  const ref = useRef();
  const { pointsGeo, linesGeo } = useMemo(() => {
    const N = 380, pts = [], cols = [];
    const pink = new THREE.Color("#ff5ce1"), cyan = new THREE.Color("#5ff2ff"), white = new THREE.Color("#ffffff");
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < N; i++) {
      const u = rnd() * 2 - 1, t = rnd() * Math.PI * 2, r = Math.sqrt(1 - u * u);
      const n = 1 + 0.12 * Math.sin(5 * t) * Math.cos(4 * u) + (rnd() - 0.5) * 0.08;
      pts.push(new THREE.Vector3(r * Math.cos(t) * 1.35 * n, u * 1.05 * n, r * Math.sin(t) * 1.15 * n));
      const c = rnd() < 0.55 ? pink : rnd() < 0.7 ? cyan : white; cols.push(c.r, c.g, c.b);
    }
    const pointsGeo = new THREE.BufferGeometry().setFromPoints(pts);
    pointsGeo.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3));
    const seg = [], segCol = [];
    for (let i = 0; i < N; i++) {
      const near = pts.map((p, j) => [p.distanceTo(pts[i]), j]).filter(([d, j]) => j > i && d < 0.42).sort((a, b) => a[0] - b[0]).slice(0, 3);
      for (const [, j] of near) { seg.push(pts[i], pts[j]); segCol.push(1, 0.55, 0.95, 0.4, 0.85, 1); }
    }
    const linesGeo = new THREE.BufferGeometry().setFromPoints(seg);
    linesGeo.setAttribute("color", new THREE.Float32BufferAttribute(segCol, 3));
    return { pointsGeo, linesGeo };
  }, []);
  useFrame((s, d) => { if (ref.current) { ref.current.rotation.y += d * 0.18; ref.current.rotation.x = Math.sin(s.clock.elapsedTime * 0.3) * 0.12; } });
  return <group position={position} scale={scale}>
    <group ref={ref}>
      <points geometry={pointsGeo}><pointsMaterial size={0.09} vertexColors sizeAttenuation transparent opacity={0.95} /></points>
      <lineSegments geometry={linesGeo}><lineBasicMaterial vertexColors transparent opacity={0.55} /></lineSegments>
    </group>
    <mesh rotation={[1.25, 0.15, 0.35]}><torusGeometry args={[1.95, 0.016, 12, 200]} /><meshBasicMaterial color="#7ff0ff" /></mesh>
    <mesh><sphereGeometry args={[1.05, 32, 32]} /><meshBasicMaterial color="#7b2cff" transparent opacity={0.12} /></mesh>
  </group>;
}

/* ---------- a group that pops in when its slide is active ---------- */
function SlideGroup({ active, children }) {
  const ref = useRef();
  useFrame((_, d) => {
    if (!ref.current) return;
    const target = active ? 1 : 0;
    const k = 1 - Math.pow(0.002, d);
    const s = THREE.MathUtils.lerp(ref.current.scale.x, target, k);
    ref.current.scale.setScalar(Math.max(s, 0.0001));
    ref.current.rotation.z = (1 - s) * 0.6;
    ref.current.visible = s > 0.01;
  });
  return <group ref={ref} scale={0.0001}>{children}</group>;
}
const F = ({ children, speed = 1.6, i = 1 }) => <Float speed={speed} rotationIntensity={0.9 * i} floatIntensity={1.2 * i}>{children}</Float>;

function Objects({ slide }) {
  const { viewport } = useThree();
  const w = viewport.width, h = viewport.height;
  const mobile = w < 6;
  const k = mobile ? 0.55 : Math.min(1, w / 11);
  const X = (f) => f * w / 2, Y = (f) => f * h / 2;
  return <>
    {/* Home: AI brain + rings, knot, star */}
    <SlideGroup active={slide === 0}>
      <Brain position={mobile ? [0.3, Y(0.6), -2] : [X(0.36), 0.1, 0]} scale={mobile ? 0.75 : 1.3 * k} />
      <F><mesh position={[X(mobile ? -0.7 : -0.85), Y(0.72), -0.5]} rotation={[1.1, 0.3, 0]} scale={k}><torusGeometry args={[0.5, 0.17, 32, 64]} /><Gloss color="#d23bff" /></mesh></F>
      <F speed={1.2}><mesh position={[X(0.82), Y(0.62), 0]} scale={k * 0.75}><torusKnotGeometry args={[0.5, 0.17, 160, 32, 2, 3]} /><Gloss color="#25d3e8" /></mesh></F>
      <F speed={2}><Star position={[X(0.78), Y(-0.55), 0.5]} scale={k * 1.1} rotation={[0.2, -0.4, 0.2]} /></F>
      <F speed={1.4}><mesh position={[X(-0.1), Y(-0.75), 0.4]} rotation={[1.3, 0, 0.4]} scale={k * 0.7}><torusGeometry args={[0.5, 0.15, 32, 64]} /><Gloss color="#25d3e8" /></mesh></F>
    </SlideGroup>
    {/* Learning */}
    <SlideGroup active={slide === 1}>
      <F><Braces position={[X(-0.9), Y(0.7), -0.4]} scale={k * 0.9} rotation={[0.2, 0.5, 0]} /></F>
      <F speed={1.3}><CodeTag position={[X(0.75), Y(0.65), 0]} scale={k} rotation={[0.3, -0.5, 0.1]} /></F>
      <F speed={1.8}><Cube color="#3fd6ff" position={[X(0.05), Y(0.55), -0.5]} scale={k} /></F>
      <F speed={1.5}><Cube color="#d23bff" position={[X(-0.55), Y(-0.65), 0.5]} scale={k * 1.1} /></F>
      <F speed={2.1}><Cube color="#7a2cff" size={0.55} position={[X(0.15), Y(-0.72), 0.3]} scale={k} /></F>
      <F speed={1.2}><Bulb position={mobile ? [X(0.6), Y(-0.55), 0.4] : [X(0.86), Y(-0.4), 0.4]} scale={k} /></F>
    </SlideGroup>
    {/* Projects */}
    <SlideGroup active={slide === 2}>
      <F><Doc position={[X(-0.78), Y(0.58), 0]} rotation={[0.1, 0.4, -0.15]} scale={k} /></F>
      <F speed={1.3}><Database position={[X(0.8), Y(0.55), -0.2]} rotation={[0.35, 0, 0.1]} scale={k * 0.95} /></F>
      <F speed={1.7}><Bulb position={[X(0.12), Y(0.6), -0.6]} scale={k * 0.8} /></F>
      <F speed={1.5}><Magnifier position={[X(-0.68), Y(-0.62), 0.4]} rotation={[0.2, 0.4, 0]} scale={k} /></F>
      <F speed={1.9}><Chat position={[X(0.62), Y(-0.6), 0.5]} rotation={[0.15, -0.4, 0]} scale={k} /></F>
    </SlideGroup>
    {/* Videos */}
    <SlideGroup active={slide === 3}>
      <F><Play position={[X(-0.82), Y(0.64), -0.3]} rotation={[0.1, 0.35, 0]} scale={k * 0.8} /></F>
      <F speed={1.4}><Heart position={[X(0.72), Y(0.5), 0]} rotation={[0.2, -0.5, -0.2]} scale={k * 1.1} color="#8a3dff" /></F>
      <F speed={1.9}><Heart position={[X(0.85), Y(0.15), 0.6]} rotation={[0.1, -0.7, 0.3]} scale={k * 0.9} color="#ff4fd8" /></F>
      <F speed={2}><Star position={[X(0.1), Y(-0.68), 0.5]} rotation={[0.2, 0.4, -0.2]} scale={k * 1.1} /></F>
      <F speed={1.5}><Heart position={[X(0.55), Y(-0.68), 0.2]} rotation={[0.2, -0.3, 0.4]} scale={k * 0.8} color="#ff3d8b" /></F>
    </SlideGroup>
  </>;
}

function Rig() {
  useFrame((state) => {
    const { pointer, camera } = state;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.45, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 0.3, 0.04);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroScene({ slide }) {
  return <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 1.6]} resize={{ offsetSize: true }} gl={{ antialias: true, alpha: true }}>
    <ambientLight intensity={0.5} />
    <directionalLight position={[3, 5, 5]} intensity={1.6} />
    <pointLight position={[-5, 2, 3]} intensity={30} color="#b44dff" />
    <pointLight position={[5, -2, 3]} intensity={25} color="#3fd6ff" />
    <Environment resolution={256}>
      <Lightformer form="rect" intensity={3} position={[0, 4, 4]} scale={[8, 2, 1]} color="#ffffff" />
      <Lightformer form="rect" intensity={2.5} position={[-5, 0, 2]} scale={[3, 6, 1]} color="#c45cff" />
      <Lightformer form="rect" intensity={2.5} position={[5, 0, 2]} scale={[3, 6, 1]} color="#4fe3ff" />
      <Lightformer form="ring" intensity={1.5} position={[0, -3, 3]} scale={3} color="#ffffff" />
    </Environment>
    <Stars radius={60} depth={30} count={1400} factor={3} fade speed={0.5} />
    <Sparkles count={60} scale={[12, 7, 4]} size={3} speed={0.35} color="#e07bff" />
    <Sparkles count={40} scale={[12, 7, 4]} size={3} speed={0.3} color="#5ff2ff" />
    <Objects slide={slide} />
    <Rig />
  </Canvas>;
}
