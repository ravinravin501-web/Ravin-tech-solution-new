import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';

export function Airings() {
  const group = useRef<THREE.Group>(null!);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    group.current.children.forEach((child, i) => {
      child.rotation.x = t * (0.2 + i * 0.1);
      child.rotation.y = t * (0.1 + i * 0.05);
      child.rotation.z = t * (0.15 + i * 0.02);
    });
  });

  return (
    <group ref={group}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        {/* Main Inner Ring */}
        <mesh>
          <torusGeometry args={[3, 0.02, 16, 100]} />
          <meshStandardMaterial color="#00f2ff" emissive="#00f2ff" emissiveIntensity={2} />
        </mesh>
        
        {/* Outer Ring */}
        <mesh scale={1.2}>
          <torusGeometry args={[3, 0.015, 16, 100]} />
          <meshStandardMaterial color="#00f2ff" emissive="#0088ff" emissiveIntensity={1} transparent opacity={0.5} />
        </mesh>

        {/* Vertical Orbital */}
        <mesh rotation={[Math.PI / 2, 0, 0]} scale={1.5}>
          <torusGeometry args={[3, 0.01, 16, 100]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.5} transparent opacity={0.3} />
        </mesh>

        {/* Central Core Sphere */}
        <mesh>
          <sphereGeometry args={[0.5, 32, 32]} />
          <MeshDistortMaterial
            color="#00f2ff"
            emissive="#00f2ff"
            emissiveIntensity={5}
            speed={4}
            distort={0.4}
            radius={1}
          />
        </mesh>
      </Float>
    </group>
  );
}
