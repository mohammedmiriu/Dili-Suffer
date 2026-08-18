import React from 'react';
import { Play, ShoppingBag, Target, Settings, Trophy, Sparkles, Zap, ShieldCheck } from 'lucide-react';
import { MascotSkin, HoverboardItem, GameStats } from '../types/game';
import { MascotAvatar } from './MascotAvatar';

interface MainMenuProps {
  highScore: number;
  totalCoins: number;
  currentSkin: MascotSkin;
  currentHoverboard: HoverboardItem;
  stats: GameStats;
  onPlay: () => void;
  onOpenShop: () => void;
  onOpenMissions: () => void;
  onOpenSettings: () => void;
}

export const MainMenu: React.FC<MainMenuProps> = ({
  highScore,
  totalCoins,
  currentSkin,
  currentHoverboard,
  stats,
  onPlay,
  onOpenShop,
  onOpenMissions,
  onOpenSettings,
}) => {
  return (
    <div id="main-menu" className="absolute inset-0 flex flex-col justify-between p-4 sm:p-6 select-none z-30 pointer-events-none">
      {/* Top Header Navigation */}
      <div className="flex justify-between items-center pointer-events-auto">
        {/* Left: Total Coins */}
        <div className="flex items-center gap-2.5 bg-slate-900/85 backdrop-blur-md px-4 py-2 rounded-2xl border border-amber-500/40 shadow-lg shadow-amber-500/10">
          <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-amber-500 via-yellow-300 to-amber-600 flex items-center justify-center shadow-md font-black text-slate-950 text-xs">
            D
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
              Data Coins
            </span>
            <span className="text-amber-300 font-black text-base sm:text-lg font-mono leading-none">
              {totalCoins.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Right: High Score & Settings */}
        <div className="flex items-center gap-2 sm:gap-3">
          {highScore > 0 && (
            <div className="flex items-center gap-2 bg-slate-900/85 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-sky-500/40 shadow-lg">
              <Trophy className="w-4 h-4 text-yellow-400" />
              <div className="flex flex-col text-right">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                  High Score
                </span>
                <span className="text-sky-300 font-black text-sm sm:text-base font-mono leading-none">
                  {highScore.toLocaleString()}
                </span>
              </div>
            </div>
          )}

          <button
            id="btn-settings-menu"
            onClick={onOpenSettings}
            aria-label="Settings"
            className="w-11 h-11 rounded-2xl bg-slate-900/85 hover:bg-slate-800 active:scale-95 text-slate-300 hover:text-white flex items-center justify-center border border-slate-700 backdrop-blur-md shadow-lg transition-all"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Center Title & Mascot Identity */}
      <div className="flex flex-col items-center text-center mt-2 pointer-events-auto">
        <div className="relative mb-2">
          <MascotAvatar size={84} />
          <div className="absolute -bottom-1 -right-1 px-2 py-0.5 rounded-full bg-sky-500 text-[10px] font-black uppercase text-slate-950 shadow-md">
            PRO
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-300 text-xs font-bold uppercase tracking-widest mb-1.5 backdrop-blur-sm">
          <Zap className="w-3.5 h-3.5 fill-current text-sky-400" />
          DLICOM ROBOT MASCOT
        </div>

        <h1 className="text-4xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-sky-200 to-sky-500 tracking-tighter drop-shadow-2xl filter">
          DILI SURFER
        </h1>

        <p className="text-xs sm:text-sm text-slate-400 font-medium max-w-sm mt-1">
          Dodge oncoming subway trains, jump barriers, collect golden D-coins, and surf the neon metro!
        </p>

        {/* Current Equipped Setup Tag */}
        <div className="flex items-center gap-3 mt-3.5 bg-slate-900/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-slate-800 text-xs text-slate-300">
          <span className="flex items-center gap-1.5">
            <span>{currentSkin.iconEmoji}</span>
            <strong className="text-white">{currentSkin.name}</strong>
          </span>
          <span className="text-slate-600">|</span>
          <span className="flex items-center gap-1.5">
            <span>{currentHoverboard.iconEmoji}</span>
            <strong className="text-sky-300">{currentHoverboard.name}</strong>
          </span>
        </div>
      </div>

      {/* Bottom Main Action CTA & Navigation */}
      <div className="flex flex-col items-center gap-3.5 mb-2 pointer-events-auto">
        {/* Big Play CTA Button */}
        <button
          id="btn-play-game"
          onClick={onPlay}
          className="group relative flex items-center justify-center gap-3 w-full max-w-xs sm:max-w-sm py-4 px-8 rounded-2xl bg-gradient-to-r from-sky-500 via-cyan-400 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-slate-950 font-black text-xl tracking-wider uppercase shadow-2xl shadow-cyan-500/30 border border-cyan-300 active:scale-95 transition-all duration-200"
        >
          <Play className="w-6 h-6 fill-current text-slate-950 group-hover:scale-110 transition-transform" />
          <span>START RUNNING</span>
        </button>

        {/* Action Buttons: Garage (Shop) & Missions */}
        <div className="flex items-center justify-center gap-3 w-full max-w-xs sm:max-w-sm">
          <button
            id="btn-open-shop"
            onClick={onOpenShop}
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-900/90 hover:bg-slate-800/90 active:scale-95 text-sky-300 hover:text-white border border-sky-500/30 backdrop-blur-md shadow-lg transition-all"
          >
            <ShoppingBag className="w-4 h-4 text-sky-400" />
            <span className="text-xs font-bold uppercase tracking-wider">Mascot Garage</span>
          </button>

          <button
            id="btn-open-missions"
            onClick={onOpenMissions}
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-900/90 hover:bg-slate-800/90 active:scale-95 text-amber-300 hover:text-white border border-amber-500/30 backdrop-blur-md shadow-lg transition-all"
          >
            <Target className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-bold uppercase tracking-wider">Missions</span>
          </button>
        </div>

        {/* Quick Controls Tip Banner */}
        <div className="text-[11px] text-slate-400 text-center font-medium bg-slate-950/70 px-4 py-1.5 rounded-full border border-slate-800/80">
          <span className="hidden sm:inline">Use <strong>Arrow Keys / WASD</strong> to Move, Jump & Duck &bull; <strong>Space</strong> for Hoverboard</span>
          <span className="sm:hidden"><strong>Swipe</strong> to Dodge & Jump &bull; <strong>Double-Tap</strong> for Hoverboard</span>
        </div>
      </div>
    </div>
  );
};
