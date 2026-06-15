"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Sparkles } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function fibonacciSphere(n: number, r: number) {
  const pts = new Float32Array(n * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const rad = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    pts[i * 3] = Math.cos(theta) * rad * r;
    pts[i * 3 + 1] = y * r;
    pts[i * 3 + 2] = Math.sin(theta) * rad * r;
  }
  return pts;
}

function Globe() {
  const points = useRef<THREE.Points>(null);
  const wire = useRef<THREE.Mesh>(null);
  const positions = useMemo(() => fibonacciSphere(1000, 1.6), []);

  useFrame((state, delta) => {
    if (points.current) {
      points.current.rotation.y += delta * 0.08;
      points.current.rotation.x = THREE.MathUtils.lerp(points.current.rotation.x, state.pointer.y * 0.3, 0.04);
      points.current.rotation.z = THREE.MathUtils.lerp(points.current.rotation.z, -state.pointer.x * 0.2, 0.04);
    }
    if (wire.current) {
      wire.current.rotation.y -= delta * 0.05;
      wire.current.rotation.x += delta * 0.02;
    }
  });

  return (
    <group>
      <Points ref={points} positions={positions} stride={3}>
        <PointMaterial transparent color="#88ccff" size={0.026} sizeAttenuation depthWrite={false} />
      </Points>
      <mesh ref={wire}>
        <icosahedronGeometry args={[1.64, 1]} />
        <meshBasicMaterial color="#2fe6ff" wireframe transparent opacity={0.08} />
      </mesh>
    </group>
  );
}

export default function TechSphere() {
  return (
    <Canvas
      dpr={[1, 1.8]}
      camera={{ position: [0, 0, 4.2], fov: 45 }}
      gl={{ alpha: true, antialias: true }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[3, 2, 4]} intensity={40} color="#3b74ff" />
      <Globe />
      <Sparkles count={55} scale={5} size={2.1} speed={0.3} color="#a06bff" opacity={0.6} />
    </Canvas>
  );
}
