"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Text, RoundedBox } from "@react-three/drei";

export default function BottleModel() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.0015;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.65, 0]} castShadow>
      {/* ===== MAIN BOTTLE BODY ===== */}
      {/* Lower Body - Premium Matte Black / Titanium */}
      <mesh castShadow receiveShadow position={[0, 0, 0]}>
        <cylinderGeometry args={[0.7, 0.7, 2.4, 64]} />
        <meshPhysicalMaterial
          color="#151515"
          metalness={0.8}
          roughness={0.4}
          clearcoat={0.1}
          clearcoatRoughness={0.4}
        />
      </mesh>

      {/* Tapered Shoulder */}
      <mesh castShadow receiveShadow position={[0, 1.4, 0]}>
        <cylinderGeometry args={[0.5, 0.7, 0.4, 64]} />
        <meshPhysicalMaterial
          color="#151515"
          metalness={0.8}
          roughness={0.4}
          clearcoat={0.1}
          clearcoatRoughness={0.4}
        />
      </mesh>

      {/* Neck */}
      <mesh castShadow receiveShadow position={[0, 1.8, 0]}>
        <cylinderGeometry args={[0.48, 0.5, 0.4, 64]} />
        <meshPhysicalMaterial
          color="#222222"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      {/* ===== CAP (GLOSSY RED) ===== */}
      <group position={[0, 2.3, 0]}>
        {/* Cap Base */}
        <mesh castShadow>
          <cylinderGeometry args={[0.52, 0.52, 0.6, 64]} />
          <meshPhysicalMaterial
            color="#d10000"
            metalness={0.3}
            roughness={0.1}
            clearcoat={1.0}
            clearcoatRoughness={0.1}
            emissive="#7a0000"
            emissiveIntensity={0.2}
          />
        </mesh>
        
        {/* Cap Top Dome */}
        <mesh castShadow position={[0, 0.3, 0]}>
          <sphereGeometry args={[0.52, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshPhysicalMaterial
            color="#d10000"
            metalness={0.3}
            roughness={0.1}
            clearcoat={1.0}
            clearcoatRoughness={0.1}
            emissive="#7a0000"
            emissiveIntensity={0.2}
          />
        </mesh>
        
        {/* Steel ring accent on cap */}
        <mesh position={[0, -0.28, 0]}>
            <cylinderGeometry args={[0.53, 0.53, 0.05, 64]} />
            <meshPhysicalMaterial color="#ffffff" metalness={1} roughness={0.1} />
        </mesh>
      </group>

      {/* ===== SMART CORE (THE "SPINE" ELECTRONICS MODULE) ===== */}
      <group position={[0, 0, 0.62]}>
        {/* Main Spine Housing */}
        <RoundedBox args={[0.6, 2.2, 0.25]} radius={0.05} smoothness={4} castShadow>
          <meshPhysicalMaterial
            color="#0a0a0a"
            metalness={0.8}
            roughness={0.5}
            clearcoat={0.2}
          />
        </RoundedBox>

        {/* Glossy Black Glass Display Panel */}
        <RoundedBox position={[0, 0.4, 0.1]} args={[0.45, 0.8, 0.06]} radius={0.02} smoothness={4}>
          <meshPhysicalMaterial
            color="#000000"
            metalness={0.9}
            roughness={0.0}
            clearcoat={1.0}
            clearcoatRoughness={0.0}
          />
        </RoundedBox>

        {/* OLED Temperature Text inside glass */}
        <Text
          position={[0, 0.55, 0.14]}
          fontSize={0.22}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          fontWeight="bold"
        >
          4°C
          <meshBasicMaterial color="#ffffff" toneMapped={false} />
        </Text>
        <Text
          position={[0, 0.35, 0.14]}
          fontSize={0.05}
          color="#00d4ff"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.1}
        >
          CHILLING ACTIVE
          <meshBasicMaterial color="#00d4ff" toneMapped={false} />
        </Text>
        
        {/* Glowing Indicator LEDs below text */}
        <mesh position={[-0.1, 0.2, 0.14]}>
          <sphereGeometry args={[0.012, 16, 16]} />
          <meshBasicMaterial color="#00d4ff" toneMapped={false} />
        </mesh>
        <mesh position={[0, 0.2, 0.14]}>
          <sphereGeometry args={[0.012, 16, 16]} />
          <meshBasicMaterial color="#00d4ff" toneMapped={false} />
        </mesh>
        <mesh position={[0.1, 0.2, 0.14]}>
          <sphereGeometry args={[0.012, 16, 16]} />
          <meshBasicMaterial color="#333333" toneMapped={false} />
        </mesh>

        {/* ===== THERMAL MODULE (PELTIER EXHAUST VENTS) ===== */}
        <group position={[0, -0.4, 0.08]}>
            <RoundedBox args={[0.45, 0.5, 0.1]} radius={0.02}>
               <meshPhysicalMaterial color="#1a1a1a" metalness={0.7} roughness={0.6} />
            </RoundedBox>
            {/* Vents */}
            {[-0.15, -0.05, 0.05, 0.15].map((y, i) => (
               <mesh key={i} position={[0, y, 0.05]}>
                   <boxGeometry args={[0.35, 0.02, 0.02]} />
                   <meshPhysicalMaterial color="#050505" metalness={0.8} roughness={0.5} />
               </mesh>
            ))}
            <Text position={[0, -0.32, 0.06]} fontSize={0.035} color="#888" letterSpacing={0.1}>
              THERMAL ENGINE
            </Text>
        </group>

        {/* ===== BATTERY COMPARTMENT ===== */}
        <group position={[0, -0.9, 0.0]}>
            <RoundedBox args={[0.5, 0.3, 0.15]} radius={0.03} castShadow>
               <meshPhysicalMaterial color="#a30000" metalness={0.6} roughness={0.3} clearcoat={0.5} />
            </RoundedBox>
            <Text position={[0, 0, 0.08]} fontSize={0.04} color="#ffffff" letterSpacing={0.1}>
                3000mAh
            </Text>
        </group>

        {/* USB-C Port */}
        <group position={[0, -1.2, 0.02]}>
          <mesh>
            <boxGeometry args={[0.15, 0.06, 0.08]} />
            <meshPhysicalMaterial color="#111" metalness={0.9} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0, 0.041]}>
            <boxGeometry args={[0.1, 0.02, 0.01]} />
            <meshBasicMaterial color="#000" />
          </mesh>
        </group>

      </group>

      {/* ===== BOTTOM FOOTREST (Silicone Base) ===== */}
      <mesh position={[0, -1.25, 0]} castShadow>
        <cylinderGeometry args={[0.7, 0.65, 0.1, 64]} />
        <meshPhysicalMaterial
          color="#050505"
          metalness={0.1}
          roughness={0.9}
        />
      </mesh>

      {/* ===== SLEEK ANNOTATION LINES & LABELS ===== */}
      <group position={[0, 0, 0.6]}>
          {/* Display Concept */}
          <group position={[0.7, 0.4, 0.1]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.003, 0.003, 0.5, 8]} />
              <meshBasicMaterial color="#ff3333" toneMapped={false} />
            </mesh>
            <mesh position={[0.25, 0, 0]}>
              <sphereGeometry args={[0.015, 16, 16]} />
              <meshBasicMaterial color="#ff3333" toneMapped={false} />
            </mesh>
            <Text position={[0.35, 0, 0]} fontSize={0.08} color="#ffffff" anchorX="left" anchorY="middle" letterSpacing={0.05}>
              OLED INTERFACE
            </Text>
          </group>

          {/* Peltier Concept */}
          <group position={[0.7, -0.4, 0.1]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.003, 0.003, 0.5, 8]} />
              <meshBasicMaterial color="#ff3333" toneMapped={false} />
            </mesh>
            <mesh position={[0.25, 0, 0]}>
              <sphereGeometry args={[0.015, 16, 16]} />
              <meshBasicMaterial color="#ff3333" toneMapped={false} />
            </mesh>
            <Text position={[0.35, 0, 0]} fontSize={0.08} color="#ffffff" anchorX="left" anchorY="middle" letterSpacing={0.05}>
              ACTIVE COOLING
            </Text>
          </group>

          {/* Battery Concept */}
          <group position={[0.7, -0.9, 0.1]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.003, 0.003, 0.5, 8]} />
              <meshBasicMaterial color="#ff3333" toneMapped={false} />
            </mesh>
            <mesh position={[0.25, 0, 0]}>
              <sphereGeometry args={[0.015, 16, 16]} />
              <meshBasicMaterial color="#ff3333" toneMapped={false} />
            </mesh>
            <Text position={[0.35, 0, 0]} fontSize={0.08} color="#ffffff" anchorX="left" anchorY="middle" letterSpacing={0.05}>
              POWER CELL
            </Text>
          </group>
      </group>

      {/* HELIOPHANIA BRANDING (Vertical on the side) */}
      <Text
        position={[-0.71, 0.2, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        fontSize={0.25}
        color="#a0a0a0"
        anchorX="center"
        anchorY="middle"
        fontWeight="bold"
        letterSpacing={0.2}
      >
        HELIOPHANIA
      </Text>

    </group>
  );
}
