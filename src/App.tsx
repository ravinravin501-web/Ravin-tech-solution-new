import React, { Suspense } from 'react';
import { ThreeScene } from './components/ThreeScene';
import { HeroUI } from './components/HeroUI';

export default function App() {
  return (
    <main className="relative w-full h-screen bg-[#020205] overflow-hidden">
      {/* Background 3D Scene */}
      <Suspense fallback={<div className="fixed inset-0 bg-[#020205] flex items-center justify-center text-neon-blue font-display tracking-widest text-xs">INITIATING_NEURAL_LINK...</div>}>
        <ThreeScene />
      </Suspense>

      {/* Foreground UI Layer */}
      <HeroUI />

      {/* Cyberpunk Vignette/Overlay */}
      <div className="fixed inset-0 pointer-events-none z-20 shadow-[inset_0_0_150px_rgba(0,0,0,0.9)] opacity-60" />
      <div className="fixed inset-0 pointer-events-none z-20 bg-gradient-to-t from-[#020205] via-transparent to-transparent opacity-80" />
    </main>
  );
}
