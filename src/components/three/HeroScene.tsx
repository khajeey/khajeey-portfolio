"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Icosahedron, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Core() {
  const ref = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const g = ref.current;
    if (!g) return;
    g.rotation.y += delta * 0.16;
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, state.pointer.y * 0.35, 0.04);
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, -state.pointer.x * 0.22, 0.04);
  });

  return (
    <group ref={ref}>
      <Icosahedron args={[1.15, 8]}>
        <MeshDistortMaterial
          color="#0a1230"
          emissive="#1c3bff"
          emissiveIntensity={0.45}
          roughness={0.16}
          metalness={0.92}
          distort={0.36}
          speed={1.7}
        />
      </Icosahedron>
      <Icosahedron args={[1.62, 1]}>
        <meshBasicMaterial color="#2fe6ff" wireframe transparent opacity={0.12} />
      </Icosahedron>
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.8]}
      camera={{ position: [0, 0, 4.6], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[4, 3, 5]} intensity={120} color="#3b74ff" />
      <pointLight position={[-5, -2, 2]} intensity={90} color="#a06bff" />
      <pointLight position={[0, 4, -4]} intensity={70} color="#2fe6ff" />
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.9}>
        <Core />
      </Float>
      <Sparkles count={70} scale={7.5} size={2.4} speed={0.35} color="#9fd8ff" opacity={0.7} />
    </Canvas>
  );
}
