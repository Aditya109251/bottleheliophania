"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Text } from "@react-three/drei";

export default function BottleModel() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.0015;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]} castShadow>
      {/* ===== MAIN BOTTLE BODY ===== */}
      {/* Lower cylindrical body (wider) */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.65, 0.68, 2.2, 128]} />
        <meshStandardMaterial
          color="#e5e5e5"
          metalness={0.8}
          roughness={0.12}
        />
      </mesh>

      {/* Middle tapered section */}
      <mesh position={[0, 1.2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.62, 0.65, 0.8, 128]} />
        <meshStandardMaterial
          color="#ececec"
          metalness={0.8}
          roughness={0.12}
        />
      </mesh>

      {/* Upper neck (narrower) */}
      <mesh position={[0, 1.8, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.48, 0.62, 0.6, 128]} />
        <meshStandardMaterial
          color="#f0f0f0"
          metalness={0.8}
          roughness={0.12}
        />
      </mesh>

      {/* ===== CAP (RED, GLOSSY) ===== */}
      <mesh position={[0, 2.25, 0]} castShadow>
        <cylinderGeometry args={[0.5, 0.45, 0.4, 128]} />
        <meshStandardMaterial
          color="#e10600"
          metalness={0.95}
          roughness={0.05}
          emissive="#e10600"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Cap top (rounded dome) */}
      <mesh position={[0, 2.5, 0]} castShadow>
        <sphereGeometry args={[0.45, 128, 64, 0, Math.PI * 2, 0, Math.PI / 2.2]} />
        <meshStandardMaterial
          color="#d60500"
          metalness={0.98}
          roughness={0.02}
          emissive="#e10600"
          emissiveIntensity={0.25}
        />
      </mesh>

      {/* ===== ELECTRONICS MODULE (RED BACK PANEL) ===== */}
      <mesh position={[0, 0.6, 0.7]} castShadow>
        <boxGeometry args={[0.5, 2.0, 0.3]} />
        <meshStandardMaterial
          color="#d60500"
          metalness={0.75}
          roughness={0.2}
          emissive="#e10600"
          emissiveIntensity={0.35}
        />
      </mesh>

      {/* Battery compartment (dark red bottom) */}
      <mesh position={[0, -1.0, 0.68]} castShadow>
        <boxGeometry args={[0.7, 0.6, 0.25]} />
        <meshStandardMaterial
          color="#7a0300"
          metalness={0.6}
          roughness={0.35}
        />
      </mesh>

      {/* Battery label stripe */}
      <mesh position={[0, -1.0, 0.9]} castShadow>
        <boxGeometry args={[0.65, 0.15, 0.05]} />
        <meshStandardMaterial
          color="#f5f5f5"
          metalness={0.4}
          roughness={0.4}
        />
      </mesh>

      {/* ===== THERMAL MODULE (PELTIER - Silver) ===== */}
      <mesh position={[0, 0.0, 0.8]} castShadow>
        <boxGeometry args={[0.55, 0.3, 0.15]} />
        <meshStandardMaterial
          color="#e0e0e0"
          metalness={0.6}
          roughness={0.2}
          emissive="#ffffff"
          emissiveIntensity={0.12}
        />
      </mesh>

      {/* Heat spreader plate */}
      <mesh position={[0, -0.5, 0.78]} castShadow>
        <boxGeometry args={[0.65, 0.1, 0.18]} />
        <meshStandardMaterial
          color="#c8c8c8"
          metalness={0.75}
          roughness={0.15}
        />
      </mesh>

      {/* ===== SMART DISPLAY (OLED Screen) ===== */}
      <mesh position={[0, 1.2, 0.75]} castShadow>
        <boxGeometry args={[0.45, 0.16, 0.04]} />
        <meshStandardMaterial
          color="#0a0a0a"
          metalness={0.25}
          roughness={0.75}
        />
      </mesh>

      {/* Display LEDs - glowing indicators */}
      <mesh position={[-0.14, 1.2, 0.8]}>
        <sphereGeometry args={[0.025, 32, 32]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={1.3}
        />
      </mesh>

      <mesh position={[0, 1.2, 0.8]}>
        <sphereGeometry args={[0.025, 32, 32]} />
        <meshStandardMaterial
          color="#ff5555"
          emissive="#ff5555"
          emissiveIntensity={1.3}
        />
      </mesh>

      <mesh position={[0.14, 1.2, 0.8]}>
        <sphereGeometry args={[0.025, 32, 32]} />
        <meshStandardMaterial
          color="#ffd700"
          emissive="#ffd700"
          emissiveIntensity={1.3}
        />
      </mesh>

      {/* ===== USB-C Charging Port ===== */}
      <mesh position={[0, -1.6, 0.65]} castShadow>
        <boxGeometry args={[0.22, 0.07, 0.09]} />
        <meshStandardMaterial
          color="#505050"
          metalness={0.35}
          roughness={0.5}
        />
      </mesh>

      {/* ===== BOTTOM FOOTREST ===== */}
      <mesh position={[0, -1.95, 0.4]} castShadow>
        <cylinderGeometry args={[0.75, 0.75, 0.08, 128]} />
        <meshStandardMaterial
          color="#a0a0a0"
          metalness={0.7}
          roughness={0.18}
        />
      </mesh>

      {/* ===== ANNOTATION LINES (Engineering diagram feel) ===== */}
      {/* Line to Peltier module */}
      <mesh position={[1.0, 0.0, 0.8]} rotation={[0, 0, Math.PI / 6]}>
        <cylinderGeometry args={[0.007, 0.007, 0.6, 12]} />
        <meshStandardMaterial
          color="#e10600"
          emissive="#e10600"
          emissiveIntensity={0.8}
        />
      </mesh>

      {/* Pointer dot for Peltier */}
      <mesh position={[1.3, 0.0, 0.8]}>
        <sphereGeometry args={[0.035, 16, 16]} />
        <meshStandardMaterial
          color="#e10600"
          emissive="#e10600"
          emissiveIntensity={0.9}
        />
      </mesh>

      {/* Line to Battery */}
      <mesh position={[1.0, -1.0, 0.7]} rotation={[0, 0, Math.PI / 5]}>
        <cylinderGeometry args={[0.007, 0.007, 0.55, 12]} />
        <meshStandardMaterial
          color="#e10600"
          emissive="#e10600"
          emissiveIntensity={0.8}
        />
      </mesh>

      {/* Pointer dot for Battery */}
      <mesh position={[1.3, -1.0, 0.7]}>
        <sphereGeometry args={[0.035, 16, 16]} />
        <meshStandardMaterial
          color="#e10600"
          emissive="#e10600"
          emissiveIntensity={0.9}
        />
      </mesh>

      {/* Line to Display */}
      <mesh position={[1.0, 1.2, 0.75]} rotation={[0, 0, Math.PI / 7]}>
        <cylinderGeometry args={[0.007, 0.007, 0.65, 12]} />
        <meshStandardMaterial
          color="#e10600"
          emissive="#e10600"
          emissiveIntensity={0.8}
        />
      </mesh>

      {/* Pointer dot for Display */}
      <mesh position={[1.35, 1.2, 0.75]}>
        <sphereGeometry args={[0.035, 16, 16]} />
        <meshStandardMaterial
          color="#e10600"
          emissive="#e10600"
          emissiveIntensity={0.9}
        />
      </mesh>

      {/* ===== 3D TEXT LABELS ===== */}
      {/* PELTIER LABEL */}
      <Text
        position={[1.9, 0.0, 0.8]}
        fontSize={0.15}
        color="#e10600"
        anchorX="left"
        anchorY="middle"
        fontWeight="bold"
      >
        PELTIER
      </Text>

      {/* BATTERY LABEL */}
      <Text
        position={[1.9, -1.0, 0.7]}
        fontSize={0.15}
        color="#e10600"
        anchorX="left"
        anchorY="middle"
        fontWeight="bold"
      >
        BATTERY
      </Text>

      {/* DISPLAY LABEL */}
      <Text
        position={[1.9, 1.2, 0.75]}
        fontSize={0.15}
        color="#e10600"
        anchorX="left"
        anchorY="middle"
        fontWeight="bold"
      >
        DISPLAY
      </Text>

      {/* HELIOPHANIA BRANDING (top) */}
      <Text
        position={[0, 3.0, 0]}
        fontSize={0.2}
        color="#e10600"
        anchorX="center"
        anchorY="middle"
        fontWeight="bold"
        letterSpacing={0.05}
      >
        HELIOPHANIA
      </Text>
    </group>
  );
}
