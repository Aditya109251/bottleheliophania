"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import BottleModel from "./BottleModel";
import { OrbitControls, Environment, ContactShadows } from "@react-three/drei";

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
        <Environment preset="city" />
        
        {/* LIGHTING */}
        <spotLight
          position={[7, 6, 6]}
          angle={0.5}
          penumbra={0.95}
          intensity={15}
          castShadow
          color="#ffffff"
        />

        <spotLight
          position={[-7, 4, 5]}
          angle={0.4}
          penumbra={0.85}
          intensity={10}
          color="#e10600"
        />

        <ambientLight intensity={1.5} />
        <pointLight position={[0, 5, -5]} intensity={1.2} />

        {/* GROUND SHADOW */}
        <ContactShadows 
          position={[0, -1.9, 0]} 
          opacity={0.8} 
          scale={10} 
          blur={2.5} 
          far={3} 
          resolution={256} 
          color="#000000" 
        />

        <BottleModel />

        <OrbitControls
          enableZoom={false}
          autoRotate
          autoRotateSpeed={0.8}
          maxPolarAngle={Math.PI / 2.1}
          minPolarAngle={Math.PI / 3}
          enableDamping
          dampingFactor={0.03}
        />
      </Suspense>
    </Canvas>
  );
}
