/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';
import { DUMMY_TRACKS, Track } from '../constants';

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
  };

  const handleEnded = () => {
    handleNext();
  };

  return (
    <div id="music-player" className="w-full max-w-sm bg-black p-6 border-2 border-white/10 shadow-2xl overflow-hidden relative group/player">
      {/* Decorative Glitch Shapes */}
      <div className="absolute top-0 right-0 w-12 h-1 bg-[#00F0FF] opacity-50 screen-tear" />
      <div className="absolute bottom-0 left-0 w-12 h-1 bg-[#FF00FF] opacity-50 screen-tear" />

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />

      <div className="flex flex-col gap-6 relative z-10">
        <div className="flex items-center gap-6">
          {/* Album Art - Pixelated Border */}
          <div className="relative w-24 h-24 flex-shrink-0 border-2 border-[#00F0FF]/30 p-1">
            <motion.div
              key={currentTrack.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="w-full h-full grayscale hover:grayscale-0 transition-all duration-300 overflow-hidden"
            >
              <img
                src={currentTrack.cover}
                alt={currentTrack.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>

          {/* Track Info */}
          <div className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTrack.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
              >
                <h4 className="text-[#00F0FF] font-display text-2xl truncate tracking-tight uppercase" data-text={currentTrack.title}>{currentTrack.title}</h4>
                <p className="text-[#8E9299] text-[10px] font-pixel uppercase tracking-[0.2em] mt-1">{currentTrack.artist}</p>
              </motion.div>
            </AnimatePresence>

            {/* Hardware Status */}
            <div className="flex gap-2 mt-3 overflow-hidden">
               {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ 
                      opacity: isPlaying ? [0.2, 1, 0.2] : 0.1,
                      backgroundColor: isPlaying ? (i % 2 === 0 ? '#00F0FF' : '#FF00FF') : '#333'
                    }}
                    transition={{ repeat: Infinity, duration: 0.1, delay: i * 0.05 }}
                    className="w-2 h-1"
                  />
               ))}
            </div>
          </div>
        </div>

        {/* Progress Bar - Brutalist */}
        <div className="space-y-4">
          <div className="h-4 w-full bg-white/5 border border-white/10 relative overflow-hidden flex items-center px-1">
            <motion.div
              className="h-2 bg-[#00F0FF] shadow-[0_0_10px_rgba(0,240,255,0.5)]"
              animate={{ width: `${progress}%` }}
              transition={{ type: "tween", duration: 0.1 }}
            />
            {/* Moving bit indicator */}
            <div className="absolute top-0 bottom-0 w-[2px] bg-white animate-pulse" style={{ left: `${progress}%` }} />
          </div>
          <div className="flex justify-between text-[#8E9299] text-[10px] font-mono tracking-widest opacity-50 uppercase">
            <span>BIT_HEAD: {audioRef.current ? formatTime(audioRef.current.currentTime) : '0:00'}</span>
            <span>EOF: {audioRef.current ? formatTime(audioRef.current.duration) : '0:00'}</span>
          </div>
        </div>

        {/* Controls - Brutalist Overlord */}
        <div className="flex items-center justify-between border-t border-white/10 pt-6">
          <button className="text-[#8E9299] hover:text-[#FF00FF] transition-colors p-2 border border-transparent hover:border-[#FF00FF]/30">
            <Volume2 className="w-4 h-4" />
          </button>
          
          <div className="flex items-center gap-4">
            <button
              onClick={handlePrev}
              className="text-white hover:text-[#00F0FF] transition-colors p-3 border border-white/10 hover:border-[#00F0FF]/30"
            >
              <SkipBack className="w-5 h-5 fill-current" />
            </button>
            
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-14 h-14 bg-[#00F0FF] text-black flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-[5px_5px_0_rgba(255,0,255,0.5)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
            >
              {isPlaying ? (
                <Pause className="w-6 h-6 fill-current" />
              ) : (
                <Play className="w-6 h-6 translate-x-[2px] fill-current" />
              )}
            </button>

            <button
              onClick={handleNext}
              className="text-white hover:text-[#00F0FF] transition-colors p-3 border border-white/10 hover:border-[#00F0FF]/30"
            >
              <SkipForward className="w-5 h-5 fill-current" />
            </button>
          </div>

          <div className="w-10 flex flex-col items-end gap-1 opacity-20">
             <div className="w-full h-[2px] bg-white" />
             <div className="w-3/4 h-[2px] bg-white" />
             <div className="w-1/2 h-[2px] bg-white" />
          </div>
        </div>
      </div>
    </div>
  );
}

function formatTime(seconds: number) {
  if (isNaN(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
