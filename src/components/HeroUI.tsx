import React from 'react';
import { motion } from 'motion/react';
import { Shield, Zap, Cpu, Database, ChevronRight, Layout, Terminal } from 'lucide-react';

export function HeroUI() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  return (
    <div className="relative z-10 w-full min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden pointer-events-none">
      {/* Background Grid Pattern (Animated) */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(#00f2ff 1px, transparent 1px), linear-gradient(90deg, #00f2ff 1px, transparent 1px)', backgroundSize: '50px 50px' }} />

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-6xl w-full flex flex-col items-center pointer-events-auto"
      >
        {/* Navigation Bar (Floating) */}
        <motion.nav 
          variants={itemVariants}
          className="absolute top-8 left-1/2 -translate-x-1/2 flex items-center gap-8 glass px-8 py-3 rounded-full text-xs font-mono tracking-widest uppercase border-white/5"
        >
          <a href="#" className="hover:text-neon-blue transition-colors">Solutions</a>
          <a href="#" className="hover:text-neon-blue transition-colors">Technology</a>
          <div className="h-4 w-[1px] bg-white/20" />
          <a href="#" className="hover:text-neon-blue transition-colors">AI Core</a>
          <a href="#" className="hover:text-neon-blue transition-colors">Network</a>
        </motion.nav>

        {/* Main Content */}
        <div className="text-center space-y-6">
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-blue/10 border border-neon-blue/20 text-[10px] font-mono text-neon-blue uppercase tracking-tighter">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-blue opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-blue"></span>
            </span>
            Neural Network Online
          </motion.div>

          <motion.h1 
            variants={itemVariants}
            className="text-6xl md:text-8xl font-display font-black tracking-tighter neon-glow"
          >
            RAVIN TECH <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-white">SOLUTION</span>
          </motion.h1>

          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-white/60 font-sans max-w-2xl mx-auto font-light leading-relaxed tracking-wide"
          >
            CREATING DIGITAL EXPERIENCE through advanced neural architectures and holographic visualization systems.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-4 pt-8">
            <button className="group relative px-8 py-4 bg-neon-blue text-black font-display font-bold text-sm uppercase tracking-widest overflow-hidden transition-all hover:scale-105 active:scale-95 neon-border">
              <span className="relative z-10 flex items-center gap-2">
                Initialize Matrix <ChevronRight className="w-4 h-4" />
              </span>
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
            
            <button className="px-8 py-4 glass text-white font-display font-bold text-sm uppercase tracking-widest border border-white/10 hover:bg-white/5 transition-all">
              Identity Portal
            </button>
          </motion.div>
        </div>

        {/* Holographic Stats/Features Panel */}
        <motion.div 
          variants={itemVariants}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-24 w-full"
        >
          {[
            { icon: Shield, label: "Cyber Security", desc: "Hardened protocols" },
            { icon: Cpu, label: "Neural Engine", desc: "Quantum processing" },
            { icon: Database, label: "Cloud Core", desc: "Infinity storage" },
            { icon: Zap, label: "Transmission", desc: "Zero latency" }
          ].map((feature, i) => (
            <div key={i} className="glass p-6 group hover:border-neon-blue/30 transition-all cursor-crosshair">
              <feature.icon className="w-6 h-6 text-neon-blue mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-sm font-display uppercase tracking-wider mb-1">{feature.label}</h3>
              <p className="text-[10px] text-white/40 font-mono uppercase">{feature.desc}</p>
            </div>
          ))}
        </motion.div>

        {/* Sidebar Info Panels */}
        <div className="absolute bottom-12 left-12 space-y-4 hidden lg:block">
          <div className="flex items-center gap-3 text-[10px] font-mono text-white/30 uppercase">
            <Layout className="w-4 h-4" />
            System Runtime: 04:22:41
          </div>
          <div className="flex items-center gap-3 text-[10px] font-mono text-white/30 uppercase">
            <Terminal className="w-4 h-4" />
            User: RA_VIN_501
          </div>
        </div>

        <div className="absolute bottom-12 right-12 flex items-center gap-4 hidden lg:flex">
          <div className="text-right">
            <p className="text-[10px] font-mono text-white/30 uppercase">Data Stream</p>
            <p className="text-xs font-display text-neon-blue tracking-widest animate-pulse">ENCRYPTED</p>
          </div>
          <div className="w-12 h-[1px] bg-neon-blue/30" />
        </div>
      </motion.div>
    </div>
  );
}
