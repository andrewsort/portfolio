"use client";

import { Canvas } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import FloatingShapes from "./FloatingShapes";
import ParticleField from "./ParticleField";

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 75 }}
      style={{ position: "absolute", inset: 0 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <color attach="background" args={["#06080d"]} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} color="#00d4ff" />
      <directionalLight position={[-5, -5, -5]} intensity={0.4} color="#7c3aed" />
      <pointLight position={[0, 0, 3]} intensity={0.6} color="#f43f5e" />

      <FloatingShapes />
      <ParticleField count={600} />

      <EffectComposer>
        <Bloom
          luminanceThreshold={0.6}
          luminanceSmoothing={0.9}
          intensity={0.8}
        />
      </EffectComposer>
    </Canvas>
  );
}
