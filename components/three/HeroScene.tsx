"use client";
import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Environment, PointMaterial, Points } from "@react-three/drei";
import * as THREE from "three";

function Rig({ children }: { children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((s, dt) => {
    if (!ref.current) return;
    ref.current.rotation.y = THREE.MathUtils.damp(ref.current.rotation.y, s.pointer.x * 0.5, 3, dt);
    ref.current.rotation.x = THREE.MathUtils.damp(ref.current.rotation.x, -s.pointer.y * 0.3, 3, dt);
  });
  return <group ref={ref}>{children}</group>;
}

function Particles({ count }: { count: number }) {
  const pos = useMemo(() => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 4 + Math.random() * 6, t = Math.random() * Math.PI * 2, p = Math.acos(2 * Math.random() - 1);
      a.set([r * Math.sin(p) * Math.cos(t), r * Math.sin(p) * Math.sin(t), r * Math.cos(p)], i * 3);
    }
    return a;
  }, [count]);
  const ref = useRef<THREE.Points>(null);
  useFrame((_, dt) => { if (ref.current) ref.current.rotation.y += dt * 0.03; });
  return (
    <Points ref={ref} positions={pos} stride={3}>
      <PointMaterial transparent color="#7dd3fc" size={0.025} sizeAttenuation depthWrite={false} />
    </Points>
  );
}

export default function HeroScene({ mobile }: { mobile: boolean }) {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, mobile ? 1.25 : 1.75]} gl={{ antialias: !mobile, powerPreference: "high-performance" }}>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 4, 5]} intensity={40} color="#22d3ee" />
      <pointLight position={[-5, -3, 3]} intensity={30} color="#8b5cf6" />
      <Rig>
        <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.2}>
          <mesh scale={1.55}>
            <icosahedronGeometry args={[1, mobile ? 24 : 48]} />
            <MeshDistortMaterial color="#1d2a6b" metalness={0.95} roughness={0.12} distort={0.35} speed={1.6} envMapIntensity={1.4} />
          </mesh>
          <mesh scale={2.3} rotation={[1.1, 0.3, 0]}>
            <torusGeometry args={[1, 0.008, 8, 160]} />
            <meshBasicMaterial color="#22d3ee" />
          </mesh>
        </Float>
        <Particles count={mobile ? 500 : 1600} />
      </Rig>
      <Environment preset="city" />
    </Canvas>
  );
}
