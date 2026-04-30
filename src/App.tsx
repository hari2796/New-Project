/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Terminal, Activity, Zap } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#060608] text-[#E0E2E6] font-sans selection:bg-[#00F0FF]/30 overflow-x-hidden flex flex-col">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
      </div>

      {/* Header Overlay */}
      <header className="relative z-50 flex items-center justify-between px-8 py-4 border-b-2 border-white/10 backdrop-blur-md bg-black/40">
        <div className="flex items-center gap-4">
          <div className="p-2 border-2 border-[#00F0FF] shadow-[2px_2px_0_#FF00FF]">
            <Terminal className="w-5 h-5 text-[#00F0FF]" />
          </div>
          <div className="flex flex-col">
            <h1 className="font-display text-2xl uppercase tracking-[0.2em] leading-none text-white glitch-text" data-text="NEON_SLITHER">
              NEON_SLITHER
            </h1>
            <span className="font-pixel text-[8px] text-[#FF00FF] tracking-[0.5em] mt-1">HARDWARE_REVISION_1.0.4</span>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <div className="flex flex-col items-end">
            <span className="font-pixel text-[8px] text-[#8E9299] uppercase tracking-widest">SYSTEM_LOAD</span>
            <div className="flex gap-1 mt-1">
              {[...Array(5)].map((_, i) => (
                <div key={i} className={`w-3 h-1 ${i < 3 ? 'bg-[#00F0FF]' : 'bg-white/10'}`} />
              ))}
            </div>
          </div>
          <div className="h-8 w-[1px] bg-white/10" />
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#39FF14] animate-pulse" />
            <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-[#39FF14]">LINK_ACTIVE</span>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1 container mx-auto flex flex-col lg:flex-row items-center justify-center gap-16 py-12 px-6">
        {/* Game Section */}
        <motion.section
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "circOut" }}
          className="relative"
        >
          {/* Corner accents */}
          <div className="absolute -top-4 -left-4 w-8 h-8 border-t-4 border-l-4 border-[#FF00FF]" />
          <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-4 border-r-4 border-[#00F0FF]" />
          
          <SnakeGame />
        </motion.section>

        {/* Console Section */}
        <motion.section
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: "circOut" }}
          className="flex flex-col gap-10 w-full max-w-sm"
        >
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-[#00F0FF]">
              <Zap className="w-4 h-4 fill-current" />
              <span className="font-pixel text-xs tracking-widest uppercase">Direct_Neural_Interface</span>
            </div>
            
            <div className="space-y-2 border-l-2 border-[#FF00FF] pl-6 py-2">
              <h2 className="text-5xl font-display tracking-tight leading-none text-white uppercase italic">
                Rhythm <span className="block text-[#00F0FF] not-italic">Engine</span>
              </h2>
              <p className="text-[#8E9299] text-xs font-pixel leading-relaxed uppercase tracking-wider">
                Sync your motor functions with the audio stream. 
                Data consumption increases volatility. 
                Avoid edge collisions at all costs.
              </p>
            </div>
          </div>

          <MusicPlayer />

          <div className="grid grid-cols-1 gap-4">
            <div className="p-4 bg-white/5 border border-white/10 flex items-center justify-between group cursor-help transition-all hover:bg-[#00F0FF]/10 hover:border-[#00F0FF]/30">
              <div className="flex flex-col">
                <span className="text-[10px] font-pixel text-[#8E9299] tracking-widest uppercase">INPUT_METHOD</span>
                <span className="text-sm font-display text-white mt-1 tracking-widest">W/A/S/D || ARROWS</span>
              </div>
              <div className="w-10 h-10 border border-white/20 flex items-center justify-center opacity-40 group-hover:opacity-100 transition-opacity">
                <div className="w-2 h-2 bg-white rotate-45" />
              </div>
            </div>
          </div>
        </motion.section>
      </main>

      {/* Terminal Footer */}
      <footer className="relative z-50 px-8 py-6 border-t-2 border-white/10 bg-black backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-8">
          <div className="flex gap-2">
            <div className="w-3 h-3 bg-[#FF00FF] glow" />
            <div className="w-3 h-3 bg-[#00F0FF] glow" />
            <div className="w-3 h-3 bg-white/20" />
          </div>
          <p className="text-[#8E9299] font-pixel text-[8px] uppercase tracking-[0.4em]">
            PROCESSED_BY_AI_STUDIO_CORE // REPL_0430
          </p>
        </div>
        
        <div className="flex items-center gap-12 font-mono text-[9px] uppercase tracking-[0.5em] text-[#8E9299]/30">
          <div className="flex gap-4">
             <span className="text-[#00F0FF]/50 animate-pulse">TX: 12.4kb/s</span>
             <span className="text-[#FF00FF]/50 animate-pulse [animation-delay:0.5s]">RX: 88.1kb/s</span>
          </div>
          <span>Uptime: 00:00:24:12</span>
        </div>
      </footer>

      {/* Global Glitch Effects */}
      <div className="scanline-overlay" />
      <div className="fixed inset-0 pointer-events-none z-[200] opacity-[0.03] bg-white mix-blend-overlay animate-pulse" />
    </div>
  );
}
