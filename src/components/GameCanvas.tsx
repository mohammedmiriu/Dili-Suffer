import React, { useEffect, useRef } from 'react';
import { GameEngine } from '../game/gameEngine';
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';

interface GameCanvasProps {
  engine: GameEngine | null;
  isPlaying: boolean;
  onDoubleTap?: () => void;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({ engine, isPlaying, onDoubleTap }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number>(0);
  const touchStartY = useRef<number>(0);
  const touchStartTime = useRef<number>(0);
  const lastTapTime = useRef<number>(0);
  const isPointerDown = useRef<boolean>(false);
  const hasSwiped = useRef<boolean>(false);

  // Keyboard controls listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!engine || !isPlaying) return;

      switch (e.code) {
        case 'ArrowLeft':
        case 'KeyA':
        case 'Numpad4':
          e.preventDefault();
          engine.moveLeft();
          break;
        case 'ArrowRight':
        case 'KeyD':
        case 'Numpad6':
          e.preventDefault();
          engine.moveRight();
          break;
        case 'ArrowUp':
        case 'KeyW':
        case 'Numpad8':
          e.preventDefault();
          engine.jump();
          break;
        case 'ArrowDown':
        case 'KeyS':
        case 'Numpad2':
          e.preventDefault();
          engine.slide();
          break;
        case 'Space':
          e.preventDefault();
          engine.activateHoverboard();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [engine, isPlaying]);

  // Pointer / Touch Start (Immediate detection + Double tap for hoverboard)
  const handlePointerDown = (clientX: number, clientY: number) => {
    touchStartX.current = clientX;
    touchStartY.current = clientY;
    touchStartTime.current = Date.now();
    isPointerDown.current = true;
    hasSwiped.current = false;

    // Check double tap for hoverboard
    const now = Date.now();
    if (now - lastTapTime.current < 280) {
      if (engine && isPlaying) {
        engine.activateHoverboard();
        if (onDoubleTap) onDoubleTap();
      }
    }
    lastTapTime.current = now;
  };

  // Pointer / Touch Move (Real-time gesture response like Subway Surfers)
  const handlePointerMove = (clientX: number, clientY: number) => {
    if (!isPointerDown.current || !engine || !isPlaying) return;

    const deltaX = clientX - touchStartX.current;
    const deltaY = clientY - touchStartY.current;
    const absX = Math.abs(deltaX);
    const absY = Math.abs(deltaY);

    const horizontalThreshold = 18; // px to trigger lane switch
    const verticalThreshold = 22; // px to trigger jump/slide

    if (!hasSwiped.current) {
      if (absX > horizontalThreshold && absX > absY) {
        if (deltaX > 0) {
          engine.moveRight();
        } else {
          engine.moveLeft();
        }
        hasSwiped.current = true;
        touchStartX.current = clientX;
        touchStartY.current = clientY;
      } else if (absY > verticalThreshold && absY > absX) {
        if (deltaY < 0) {
          engine.jump();
        } else {
          engine.slide();
        }
        hasSwiped.current = true;
        touchStartX.current = clientX;
        touchStartY.current = clientY;
      }
    } else {
      // Allow chained rapid lane swipes in a single long drag
      if (absX > 32 && absX > absY) {
        if (deltaX > 0) {
          engine.moveRight();
        } else {
          engine.moveLeft();
        }
        touchStartX.current = clientX;
        touchStartY.current = clientY;
      }
    }
  };

  const handlePointerUp = (clientX: number, clientY: number) => {
    if (!isPointerDown.current || !engine || !isPlaying) {
      isPointerDown.current = false;
      return;
    }

    // Fallback for very fast flick
    if (!hasSwiped.current) {
      const deltaX = clientX - touchStartX.current;
      const deltaY = clientY - touchStartY.current;
      const deltaTime = Date.now() - touchStartTime.current;

      if (deltaTime < 350) {
        if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 15) {
          if (deltaX > 0) engine.moveRight();
          else engine.moveLeft();
        } else if (Math.abs(deltaY) > 15) {
          if (deltaY < 0) engine.jump();
          else engine.slide();
        }
      }
    }

    isPointerDown.current = false;
    hasSwiped.current = false;
  };

  return (
    <div
      id="game-canvas-wrapper"
      ref={containerRef}
      onPointerDown={(e) => handlePointerDown(e.clientX, e.clientY)}
      onPointerMove={(e) => handlePointerMove(e.clientX, e.clientY)}
      onPointerUp={(e) => handlePointerUp(e.clientX, e.clientY)}
      onPointerCancel={() => { isPointerDown.current = false; hasSwiped.current = false; }}
      onTouchStart={(e) => {
        if (e.touches.length === 1) {
          handlePointerDown(e.touches[0].clientX, e.touches[0].clientY);
        }
      }}
      onTouchMove={(e) => {
        if (e.touches.length === 1) {
          handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
        }
      }}
      onTouchEnd={(e) => {
        if (e.changedTouches.length === 1) {
          handlePointerUp(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
        }
      }}
      className="absolute inset-0 z-10 select-none overflow-hidden touch-none pointer-events-auto cursor-grab active:cursor-grabbing"
    >
      {/* Visual On-Screen Controls Overlay for Touch / Mobile / Accessibility */}
      {isPlaying && (
        <div
          id="touch-dpad-controls"
          className="absolute inset-0 pointer-events-none flex flex-col justify-between p-4 z-10 sm:hidden"
        >
          {/* Top prompt */}
          <div className="text-center text-xs text-sky-300/60 font-medium pt-20">
            Swipe anywhere or use buttons
          </div>

          {/* Bottom Virtual Control Buttons */}
          <div className="flex justify-between items-end pb-6 pointer-events-auto">
            {/* Left/Right Steer */}
            <div className="flex items-center gap-2 bg-slate-900/70 backdrop-blur-md p-2 rounded-2xl border border-slate-700/60 shadow-xl">
              <button
                id="btn-move-left"
                onPointerDown={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  engine?.moveLeft();
                }}
                aria-label="Move Left"
                className="w-14 h-14 rounded-xl bg-slate-800/90 active:bg-sky-600 text-sky-400 active:text-white flex items-center justify-center border border-slate-600/50 shadow-lg active:scale-95 transition-transform"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
              <button
                id="btn-move-right"
                onPointerDown={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  engine?.moveRight();
                }}
                aria-label="Move Right"
                className="w-14 h-14 rounded-xl bg-slate-800/90 active:bg-sky-600 text-sky-400 active:text-white flex items-center justify-center border border-slate-600/50 shadow-lg active:scale-95 transition-transform"
              >
                <ChevronRight className="w-8 h-8" />
              </button>
            </div>

            {/* Jump / Slide Actions */}
            <div className="flex items-center gap-2 bg-slate-900/70 backdrop-blur-md p-2 rounded-2xl border border-slate-700/60 shadow-xl">
              <button
                id="btn-slide"
                onPointerDown={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  engine?.slide();
                }}
                aria-label="Slide / Duck"
                className="w-14 h-14 rounded-xl bg-slate-800/90 active:bg-amber-600 text-amber-400 active:text-white flex flex-col items-center justify-center border border-slate-600/50 shadow-lg active:scale-95 transition-transform"
              >
                <ChevronDown className="w-5 h-5" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Duck</span>
              </button>
              <button
                id="btn-jump"
                onPointerDown={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  engine?.jump();
                }}
                aria-label="Jump / Thruster"
                className="w-14 h-14 rounded-xl bg-sky-500 active:bg-sky-400 text-white flex flex-col items-center justify-center border border-sky-400/60 shadow-lg active:scale-95 transition-transform"
              >
                <ChevronUp className="w-5 h-5" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Jump</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
