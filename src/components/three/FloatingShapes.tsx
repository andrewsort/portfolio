"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function FloatingShape({
  position,
  geometry,
  color,
  speed,
  distort,
  scale,
}: {
  position: [number, number, number];
  geometry: "icosahedron" | "octahedron" | "torus" | "dodecahedron";
  color: string;
  speed: number;
  distort: number;
  scale: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const initialY = position[1];

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    meshRef.current.rotation.x = t * speed * 0.3;
    meshRef.current.rotation.y = t * speed * 0.5;
    meshRef.current.position.y = initialY + Math.sin(t * speed * 0.8) * 0.3;
  });

  const geom = useMemo(() => {
    switch (geometry) {
      case "icosahedron":
        return <icosahedronGeometry args={[1, 1]} />;
      case "octahedron":
        return <octahedronGeometry args={[1, 0]} />;
      case "torus":
        return <torusGeometry args={[1, 0.4, 16, 32]} />;
      case "dodecahedron":
        return <dodecahedronGeometry args={[1, 0]} />;
    }
  }, [geometry]);

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      {geom}
      <MeshDistortMaterial
        color={color}
        speed={speed * 2}
        distort={distort}
        roughness={0.2}
        metalness={0.8}
        transparent
        opacity={0.7}
      />
    </mesh>
  );
}

export default function FloatingShapes() {
  return (
    <group>
      <FloatingShape
        position={[-3, 1.5, -2]}
        geometry="icosahedron"
        color="#00d4ff"
        speed={0.4}
        distort={0.3}
        scale={0.8}
      />
      <FloatingShape
        position={[3.5, -1, -3]}
        geometry="octahedron"
        color="#7c3aed"
        speed={0.3}
        distort={0.4}
        scale={0.6}
      />
      <FloatingShape
        position={[-1.5, -2, -1.5]}
        geometry="torus"
        color="#f43f5e"
        speed={0.25}
        distort={0.2}
        scale={0.5}
      />
      <FloatingShape
        position={[2, 2.5, -4]}
        geometry="dodecahedron"
        color="#00d4ff"
        speed={0.35}
        distort={0.25}
        scale={0.45}
      />
    </group>
  );
}
