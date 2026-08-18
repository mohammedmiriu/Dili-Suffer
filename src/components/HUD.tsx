import React from 'react';
import { Pause, Zap, Disc3, Shield, FastForward, Magnet, Sparkles } from 'lucide-react';
import { PowerupState } from '../types/game';
import { MascotAvatar } from './MascotAvatar';

interface HUDProps {
  score: number;
  highScore: number;
  distance: number;
  coins: number;
  multiplier: number;
  activePowerups: PowerupState[];
  isHoverboardActive: boolean;
  hoverboardTimeLeft: number;
  onPause: () => void;
  onActivateHoverboard: () => void;
}

export const HUD: React.FC<HUDProps> = ({
  score,
  highScore,
  distance,
  coins,
  multiplier,
  activePowerups,
  isHoverboardActive,
  hoverboardTimeLeft,
  onPause,
  onActivateHoverboard,
}) => {
  const getPowerupIcon = (type: string) => {
    switch (type) {
      case 'magnet':
        return <Magnet className="w-4 h-4 text-red-400" />;
      case 'jetpack':
        return <FastForward className="w-4 h-4 text-purple-400" />;
      case 'multiplier':
        return <Sparkles className="w-4 h-4 text-emerald-400" />;
      case 'super_sneakers':
        return <Zap className="w-4 h-4 text-blue-400" />;
      case 'shield':
        return <Shield className="w-4 h-4 text-cyan-400" />;
      default:
        return <Disc3 className="w-4 h-4 text-yellow-400" />;
    }
  };

  const getPowerupName = (type: string) => {
    switch (type) {
      case 'magnet':
        return 'MAGNET';
      case 'jetpack':
        return 'JETPACK';
      case 'multiplier':
        return '2X MULTI';
      case 'super_sneakers':
        return 'SNEAKERS';
      case 'shield':
        return 'SHIELD';
      default:
        return 'POWERUP';
    }
  };

  return (
    <div id="game-hud" className="absolute inset-0 pointer-events-none p-4 select-none z-20 flex flex-col justify-between">
      {/* Top Header Bar */}
      <div className="flex justify-between items-start">
        {/* Left: Mascot Badge + Coins, Multiplier & Distance */}
        <div className="flex items-center gap-3 pointer-events-auto">
          {/* Mascot Mini Portrait */}
          <div className="relative">
            <MascotAvatar size={42} glow={false} />
            <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-slate-900 rounded-full" />
          </div>

          <div className="flex flex-col gap-1.5">
            {/* Coin Counter */}
            <div className="flex items-center gap-2 bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-full border border-amber-500/40 shadow-lg shadow-amber-500/10">
              <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-300 flex items-center justify-center shadow-inner font-black text-slate-950 text-[10px]">
                D
              </div>
              <span className="text-amber-300 font-black text-base tracking-wider font-mono">
                {coins.toLocaleString()}
              </span>
            </div>

            {/* Multiplier & Distance Badges */}
            <div className="flex items-center gap-1.5">
              <div className="flex items-center gap-1 bg-gradient-to-r from-cyan-600 to-blue-600 px-2 py-0.5 rounded-full text-white text-[11px] font-black shadow-md border border-cyan-400/40">
                <Zap className="w-3 h-3 fill-current" />
                <span>{multiplier}X</span>
              </div>
              <div className="bg-slate-900/70 backdrop-blur-sm px-2 py-0.5 rounded-full text-slate-300 text-[11px] font-mono border border-slate-700">
                {distance}m
              </div>
            </div>
          </div>
        </div>

        {/* Right: Score, High Score & Pause Button */}
        <div className="flex items-start gap-3 pointer-events-auto">
          <div className="flex flex-col items-end">
            <div className="text-[10px] uppercase font-bold tracking-widest text-sky-400/80">
              Score
            </div>
            <div className="text-2xl sm:text-3xl font-black text-white font-mono tracking-tight drop-shadow-md">
              {score.toString().padStart(6, '0')}
            </div>
            {highScore > 0 && (
              <div className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
                <span className="text-amber-400 font-semibold">HIGH:</span>
                <span>{highScore.toLocaleString()}</span>
              </div>
            )}
          </div>

          {/* Pause Button */}
          <button
            id="hud-pause-btn"
            onClick={onPause}
            aria-label="Pause Game"
            className="w-10 h-10 rounded-xl bg-slate-900/80 hover:bg-slate-800 active:scale-95 text-white flex items-center justify-center border border-slate-700 backdrop-blur-md shadow-lg transition-all"
          >
            <Pause className="w-5 h-5 fill-current" />
          </button>
        </div>
      </div>

      {/* Middle-Left: Active Powerup Timers */}
      <div className="flex flex-col gap-2 max-w-[200px] mt-4 pointer-events-none">
        {activePowerups.map((p) => {
          const percent = Math.max(0, Math.min(100, (p.timeLeft / p.duration) * 100));
          return (
            <div
              key={p.type}
              className="flex items-center gap-2 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700 shadow-md animate-pulse"
            >
              {getPowerupIcon(p.type)}
              <div className="flex-1">
                <div className="flex justify-between items-center text-[10px] font-bold text-slate-300">
                  <span>{getPowerupName(p.type)}</span>
                  <span className="font-mono text-cyan-400">{Math.ceil(p.timeLeft)}s</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-1">
                  <div
                    className="h-full bg-gradient-to-r from-sky-400 to-cyan-300 transition-all duration-100"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Controls & Hoverboard Widget */}
      <div className="flex justify-end items-end pb-2 sm:pb-4 pointer-events-auto">
        {/* Hoverboard Trigger Button */}
        <button
          id="hud-hoverboard-btn"
          onClick={onActivateHoverboard}
          disabled={isHoverboardActive}
          className={`relative group flex items-center gap-2 px-4 py-2.5 rounded-2xl backdrop-blur-md border shadow-xl transition-all duration-200 ${
            isHoverboardActive
              ? 'bg-cyan-950/80 border-cyan-400 text-cyan-300 ring-2 ring-cyan-400/50'
              : 'bg-slate-900/80 hover:bg-slate-800/90 active:scale-95 border-sky-500/50 text-white hover:border-sky-400'
          }`}
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-sky-500 to-cyan-400 flex items-center justify-center text-slate-950 font-bold shadow-md">
            🛹
          </div>
          <div className="flex flex-col text-left">
            <span className="text-xs font-black tracking-wider uppercase">
              {isHoverboardActive ? 'SURFING!' : 'HOVERBOARD'}
            </span>
            <span className="text-[10px] text-slate-400">
              {isHoverboardActive ? `${Math.ceil(hoverboardTimeLeft)}s Crash Guard` : 'Double-tap / Space'}
            </span>
          </div>
        </button>
      </div>
    </div>
  );
};
