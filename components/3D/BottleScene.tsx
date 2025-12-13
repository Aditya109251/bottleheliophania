"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import BottleModel from "./BottleModel";
import { OrbitControls } from "@react-three/drei";

export default function BottleScene() {
  return (
    <Canvas
      className="w-full h-full"
      camera={{ position: [0, 0.5, 6.5], fov: 45 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
    >
      <Suspense fallback={null}>
        {/* LIGHTING */}
        <spotLight
          position={[7, 6, 6]}
          angle={0.5}
          penumbra={0.95}
          intensity={3}
          castShadow
          color="#ffffff"
        />

        <spotLight
          position={[-7, 4, 5]}
          angle={0.4}
          penumbra={0.85}
          intensity={1.6}
          color="#e10600"
        />

        <ambientLight intensity={0.65} />
        <pointLight position={[0, 5, -5]} intensity={0.7} />

        {/* GROUND */}
        <mesh position={[0, -2.1, 0]} receiveShadow>
          <cylinderGeometry args={[12, 12, 0.1, 128]} />
          <meshStandardMaterial
            color="#050505"
            metalness={0.99}
            roughness={0.01}
          />
        </mesh>

        <BottleModel />

        <OrbitControls
          enableZoom={false}
          autoRotate
          autoRotateSpeed={0.4}
          maxPolarAngle={Math.PI / 2.25}
          minPolarAngle={Math.PI / 3}
          enableDamping
          dampingFactor={0.03}
        />
      </Suspense>
    </Canvas>
  );
}
