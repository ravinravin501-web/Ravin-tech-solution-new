import React, { useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, Environment, Stars } from '@react-three/drei';
import { Bloom, EffectComposer, ChromaticAberration, Noise } from '@react-three/postprocessing';
import { AmbientParticles } from './AmbientParticles';
import { Airings } from './Airings';
import { FloatingCubes } from './FloatingCubes';

function CinematicCamera() {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null!);
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    // Slow zoom in effect
    state.camera.position.z = 15 - Math.min(t * 0.1, 5);
    // Slight floating rotation
    state.camera.position.x = Math.sin(t * 0.2) * 0.5;
    state.camera.position.y = Math.cos(t * 0.2) * 0.5;
    state.camera.lookAt(0, 0, 0);
  });

  return <PerspectiveCamera ref={cameraRef} makeDefault position={[0, 0, 15]} fov={40} />;
}

export function ThreeScene() {
  return (
    <div className="fixed inset-0 z-0 bg-[#020205]">
      <Canvas dpr={[1, 2]}>
        <CinematicCamera />
        
        {/* Lighting */}
        <ambientLight intensity={0.2} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} color="#00f2ff" />
        <pointLight position={[-10, -10, -10]} color="#ff00ff" intensity={0.5} />
        
        {/* Environment */}
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        <AmbientParticles />
        <Airings />
        <FloatingCubes count={8} />

        {/* Local lighting to replace external environment for robustness */}
        <pointLight position={[5, 10, 5]} intensity={1.5} color="#00f2ff" />
        <pointLight position={[-5, -5, -5]} intensity={0.5} color="#ff00ff" />
        
        {/* Post-processing: Bloom is critical for the neon glow */}
        <EffectComposer>
          <Bloom 
            luminanceThreshold={1} 
            mipmapBlur 
            intensity={1.5} 
            radius={0.4} 
          />
          <Noise opacity={0.05} />
          <ChromaticAberration offset={[0.002, 0.002]} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
