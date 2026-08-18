import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { RotateCcw, ShoppingBag, Trophy, Zap, ArrowRight, HeartPulse, Home } from 'lucide-react';
import { soundManager } from '../audio/soundManager';
import { MascotAvatar } from './MascotAvatar';

interface GameOverModalProps {
  score: number;
  highScore: number;
  distance: number;
  coinsEarned: number;
  totalCoins: number;
  isNewHighScore: boolean;
  onRestart: () => void;
  onRevive: () => void;
  onOpenShop: () => void;
  onHome: () => void;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({
  score,
  highScore,
  distance,
  coinsEarned,
  totalCoins,
  isNewHighScore,
  onRestart,
  onRevive,
  onOpenShop,
  onHome,
}) => {
  const REVIVE_COST = 50;
  const canRevive = totalCoins >= REVIVE_COST;

  useEffect(() => {
    if (isNewHighScore) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#00f5ff', '#38bdf8', '#fbbf24', '#ec4899'],
      });
    }
  }, [isNewHighScore]);

  return (
    <div id="game-over-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn select-none">
      <div className="relative w-full max-w-md bg-slate-900/95 border border-slate-800 rounded-3xl p-6 shadow-2xl overflow-hidden text-center">
        {/* Neon Glow accent behind title */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-48 h-48 bg-sky-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Mascot Avatar Top Header */}
        <div className="flex justify-center mb-2">
          <MascotAvatar size={68} />
        </div>

        {/* Title */}
        <div className="relative">
          {isNewHighScore ? (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-black uppercase tracking-wider mb-2">
              <Trophy className="w-3.5 h-3.5 fill-current" />
              NEW RECORD!
            </div>
          ) : (
            <div className="text-xs font-black uppercase tracking-widest text-red-400 mb-1">
              RUN TERMINATED
            </div>
          )}

          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            {isNewHighScore ? 'HIGH SCORE!' : 'GAME OVER'}
          </h2>
        </div>

        {/* Big Score Display */}
        <div className="my-4 p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80">
          <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
            Final Score
          </div>
          <div className="text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-300 to-white font-mono my-1">
            {score.toLocaleString()}
          </div>
          <div className="flex justify-center items-center gap-4 text-xs font-mono text-slate-400 mt-2">
            <div>
              <span className="text-slate-500">DIST: </span>
              <strong className="text-white">{distance}m</strong>
            </div>
            <div>&bull;</div>
            <div>
              <span className="text-slate-500">BEST: </span>
              <strong className="text-amber-400">{highScore.toLocaleString()}</strong>
            </div>
          </div>
        </div>

        {/* Coins Collected Summary */}
        <div className="flex items-center justify-between p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 mb-4 text-left">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-300 flex items-center justify-center text-slate-950 font-black text-xs shadow-md">
              D
            </div>
            <div>
              <div className="text-xs font-bold text-amber-300">Data Coins Collected</div>
              <div className="text-[11px] text-slate-400">Total Wallet: {totalCoins.toLocaleString()}</div>
            </div>
          </div>
          <span className="text-xl font-black text-amber-400 font-mono">
            +{coinsEarned}
          </span>
        </div>

        {/* Revive Button if affordable */}
        {canRevive && (
          <button
            id="btn-revive-game"
            onClick={() => {
              soundManager.playButtonClick();
              onRevive();
            }}
            className="w-full mb-3 py-3 px-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 active:scale-98 text-white font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 border border-emerald-400/40 transition-all"
          >
            <HeartPulse className="w-5 h-5 text-emerald-200" />
            <span>REVIVE & CONTINUE ({REVIVE_COST} Coins)</span>
          </button>
        )}

        {/* Main Restart Button */}
        <button
          id="btn-restart-game"
          onClick={() => {
            soundManager.playButtonClick();
            onRestart();
          }}
          className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 active:scale-98 text-slate-950 font-black text-lg uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-xl shadow-sky-500/20 border border-sky-300 transition-all"
        >
          <RotateCcw className="w-5 h-5 text-slate-950" />
          <span>SURF AGAIN</span>
        </button>

        {/* Bottom Secondary Actions */}
        <div className="flex items-center gap-2 mt-3">
          <button
            id="btn-gameover-shop"
            onClick={() => {
              soundManager.playButtonClick();
              onOpenShop();
            }}
            className="flex-1 py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 active:scale-95 text-sky-300 hover:text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 border border-slate-700 transition-all"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Shop & Upgrades</span>
          </button>

          <button
            id="btn-gameover-home"
            onClick={() => {
              soundManager.playButtonClick();
              onHome();
            }}
            className="flex-1 py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-300 hover:text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 border border-slate-700 transition-all"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Menu</span>
          </button>
        </div>
      </div>
    </div>
  );
};
