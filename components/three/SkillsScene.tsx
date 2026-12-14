"use client";
import { Canvas } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";

const shapes: { p: [number, number, number]; c: string; g: "oct" | "tor" | "dod" | "ico"; s: number }[] = [
  { p: [-3.2, 1.2, 0], c: "#3b82f6", g: "oct", s: 0.7 },
  { p: [3.1, -0.8, -1], c: "#8b5cf6", g: "tor", s: 0.6 },
  { p: [0.4, 2, -2], c: "#22d3ee", g: "dod", s: 0.55 },
  { p: [-1.5, -2, -1], c: "#6366f1", g: "ico", s: 0.5 },
];

export default function SkillsScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 1.5]}>
      <ambientLight intensity={0.4} />
      <pointLight position={[4, 4, 4]} intensity={30} color="#22d3ee" />
      {shapes.map((s, i) => (
        <Float key={i} speed={1 + i * 0.3} rotationIntensity={1.2} floatIntensity={1.5} position={s.p}>
          <mesh scale={s.s}>
            {s.g === "oct" && <octahedronGeometry />}
            {s.g === "tor" && <torusKnotGeometry args={[0.7, 0.22, 96, 12]} />}
            {s.g === "dod" && <dodecahedronGeometry />}
            {s.g === "ico" && <icosahedronGeometry />}
            <meshStandardMaterial color={s.c} metalness={0.9} roughness={0.2} wireframe={i % 2 === 1} />
          </mesh>
        </Float>
      ))}
      <Environment preset="night" />
    </Canvas>
  );
}
