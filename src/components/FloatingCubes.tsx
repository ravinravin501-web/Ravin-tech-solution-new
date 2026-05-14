import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'three';

export function FloatingCubes({ count = 5 }) {
  const meshRefs = useRef<THREE.Mesh[]>([]);

  const cubes = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      position: [
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 10 - 5
      ] as [number, number, number],
      size: Math.random() * 0.5 + 0.2,
      speed: Math.random() * 0.5 + 0.2,
      rotationSpeed: Math.random() * 0.5
    }));
  }, [count]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    meshRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      mesh.position.y += Math.sin(t * cubes[i].speed) * 0.01;
      mesh.rotation.x += 0.01;
      mesh.rotation.y += 0.01;
    });
  });

  return (
    <>
      {cubes.map((cube, i) => (
        <mesh
          key={i}
          ref={(el) => (meshRefs.current[i] = el!)}
          position={cube.position}
        >
          <boxGeometry args={[cube.size, cube.size, cube.size]} />
          <MeshWobbleMaterial
            color="#00f2ff"
            emissive="#00f2ff"
            emissiveIntensity={0.5}
            factor={0.4}
            speed={2}
            transparent
            opacity={0.4}
          />
        </mesh>
      ))}
    </>
  );
}
