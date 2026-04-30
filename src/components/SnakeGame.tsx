/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GRID_SIZE, INITIAL_SPEED, MIN_SPEED } from '../constants';

interface Point {
  x: number;
  y: number;
}

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Point>({ x: 0, y: -1 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [highScore, setHighScore] = useState(0);

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake((prevSnake) => {
      const head = {
        x: prevSnake[0].x + direction.x,
        y: prevSnake[0].y + direction.y,
      };

      // Collision with walls
      if (
        head.x < 0 ||
        head.x >= GRID_SIZE ||
        head.y < 0 ||
        head.y >= GRID_SIZE
      ) {
        setGameOver(true);
        return prevSnake;
      }

      // Collision with self
      if (prevSnake.some((segment) => segment.x === head.x && segment.y === head.y)) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [head, ...prevSnake];

      // Check if food is eaten
      if (head.x === food.x && head.y === food.y) {
        setScore((s) => s + 10);
        generateFood(newSnake);
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, isPaused]);

  const generateFood = (currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some((s) => s.x === newFood.x && s.y === newFood.y)) break;
    }
    setFood(newFood);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          setIsPaused(false);
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          setIsPaused(false);
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          setIsPaused(false);
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          setIsPaused(false);
          break;
        case ' ':
          setIsPaused((p) => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const speed = Math.max(MIN_SPEED, INITIAL_SPEED - score / 5);
    const interval = setInterval(moveSnake, speed);
    return () => clearInterval(interval);
  }, [moveSnake, score]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear canvas
    ctx.fillStyle = '#0C0C0E';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Draw snake
    snake.forEach((segment, index) => {
      const isHead = index === 0;
      ctx.fillStyle = isHead ? '#00F0FF' : 'rgba(0, 240, 255, 0.6)';
      
      // Add glow effect
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#00F0FF';
      
      const padding = 2;
      ctx.fillRect(
        segment.x * cellSize + padding,
        segment.y * cellSize + padding,
        cellSize - padding * 2,
        cellSize - padding * 2
      );
      
      ctx.shadowBlur = 0;
    });

    // Draw food
    ctx.fillStyle = '#FF00FF';
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#FF00FF';
    ctx.beginPath();
    const centerX = food.x * cellSize + cellSize / 2;
    const centerY = food.y * cellSize + cellSize / 2;
    ctx.arc(centerX, centerY, cellSize / 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

  }, [snake, food]);

  const resetGame = () => {
    if (score > highScore) setHighScore(score);
    setSnake([{ x: 10, y: 10 }]);
    setFood({ x: 5, y: 5 });
    setDirection({ x: 0, y: -1 });
    setScore(0);
    setGameOver(false);
    setIsPaused(true);
  };

  return (
    <div id="snake-container" className="relative flex flex-col items-center gap-6 p-8 bg-[#0C0C0E]/50 rounded-3xl border border-white/10 backdrop-blur-xl shadow-2xl">
      <div className="flex justify-between w-full px-4 mb-4 items-end">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#FF00FF] font-pixel mb-1">SCORE_BUFFER</span>
          <div className="flex items-baseline gap-2">
            <span 
              className="text-6xl font-display text-[#00F0FF] glitch-text leading-none transition-all duration-75"
              data-text={score.toString().padStart(4, '0')}
            >
              {score.toString().padStart(4, '0')}
            </span>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#8E9299] font-pixel mb-1">MAX_RECORDS</span>
          <span className="text-3xl font-display text-[#FF00FF]/50">{highScore.toString().padStart(4, '0')}</span>
        </div>
      </div>

      <div className="relative group border-4 border-[#00F0FF]/20 p-1 bg-black">
        <div className="absolute -inset-1 bg-gradient-to-r from-[#00F0FF] to-[#FF00FF] opacity-20 blur-sm group-hover:opacity-40 transition-opacity" />
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="relative z-10 block rounded-none shadow-[0_0_50px_rgba(0,240,255,0.05)]"
        />
        
        <AnimatePresence>
          {isPaused && !gameOver && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 flex items-center justify-center bg-black/80 backdrop-blur-[2px]"
            >
              <div className="text-center screen-tear">
                <h3 className="text-[#00F0FF] text-4xl font-display tracking-[0.2em] mb-4">SYSTEM_HALTED</h3>
                <p className="text-[#FF00FF] text-xs font-pixel uppercase tracking-widest animate-pulse">Execute Link Input</p>
              </div>
            </motion.div>
          )}

          {gameOver && (
            <motion.div
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-30 flex items-center justify-center bg-[#FF00FF]/10 backdrop-blur-md"
            >
              <div className="text-center p-8 bg-black border-2 border-[#FF00FF] shadow-[0_0_30px_rgba(255,0,255,0.4)] screen-tear">
                <h3 className="text-[#FF00FF] text-5xl font-display tracking-tighter mb-2" data-text="FATAL_ERROR">FATAL_ERROR</h3>
                <div className="h-[2px] w-full bg-[#FF00FF] my-4 overflow-hidden">
                  <motion.div 
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    className="h-full w-1/2 bg-white"
                  />
                </div>
                <p className="text-[#00F0FF] text-2xl font-display mb-8">FINAL_LOG: {score}</p>
                <button
                  id="restart-button"
                  onClick={resetGame}
                  className="px-8 py-4 bg-transparent border-2 border-[#00F0FF] text-[#00F0FF] font-display text-xl uppercase tracking-[0.2em] hover:bg-[#00F0FF] hover:text-black transition-all duration-75 active:scale-95 shadow-[0_0_15px_rgba(0,240,255,0.3)] relative overflow-hidden group/btn"
                >
                  <span className="relative z-10">REBOOT_CORE</span>
                  <div className="absolute inset-0 bg-[#00F0FF] translate-y-full group-hover/btn:translate-y-0 transition-transform duration-75" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex gap-12 text-[#8E9299] font-pixel text-[10px] uppercase tracking-[0.3em] opacity-60">
        <span className="flex items-center gap-2">
          <kbd className="bg-white/5 px-1 rounded border border-white/10 text-white">KEYS</kbd> NAVIGATE
        </span>
        <span className="flex items-center gap-2">
          <kbd className="bg-white/5 px-1 rounded border border-white/10 text-white">SPACE</kbd> INTERRUPT
        </span>
      </div>
    </div>
  );
}
