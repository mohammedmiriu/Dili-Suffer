import React from 'react';
import { Play, RotateCcw, Home, Volume2, VolumeX } from 'lucide-react';
import { soundManager } from '../audio/soundManager';

interface PauseModalProps {
  score: number;
  distance: number;
  coins: number;
  isMuted: boolean;
  onToggleMute: () => void;
  onResume: () => void;
  onRestart: () => void;
  onHome: () => void;
}

export const PauseModal: React.FC<PauseModalProps> = ({
  score,
  distance,
  coins,
  isMuted,
  onToggleMute,
  onResume,
  onRestart,
  onHome,
}) => {
  return (
    <div id="pause-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn select-none">
      <div className="relative w-full max-w-sm bg-slate-900/95 border border-slate-800 rounded-3xl p-6 shadow-2xl text-center">
        <div className="text-[10px] font-black uppercase tracking-widest text-sky-400 mb-1">
          Cyber Runner Suspended
        </div>
        <h2 className="text-3xl font-black text-white mb-4">GAME PAUSED</h2>

        {/* Current Run Metrics */}
        <div className="grid grid-cols-3 gap-2 p-3 bg-slate-950/80 rounded-2xl border border-slate-800/80 mb-6 font-mono text-center">
          <div>
            <div className="text-[10px] text-slate-500 font-bold uppercase">Score</div>
            <div className="text-sm font-black text-white">{score.toLocaleString()}</div>
          </div>
          <div>
            <div className="text-[10px] text-slate-500 font-bold uppercase">Dist</div>
            <div className="text-sm font-black text-sky-400">{distance}m</div>
          </div>
          <div>
            <div className="text-[10px] text-slate-500 font-bold uppercase">Coins</div>
            <div className="text-sm font-black text-amber-400">+{coins}</div>
          </div>
        </div>

        {/* Resume Button */}
        <button
          id="btn-resume-game"
          onClick={() => {
            soundManager.playButtonClick();
            onResume();
          }}
          className="w-full py-3.5 px-4 mb-3 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 active:scale-98 text-slate-950 font-black text-base uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-sky-500/20 border border-sky-300 transition-all"
        >
          <Play className="w-5 h-5 fill-current text-slate-950" />
          <span>RESUME SURFING</span>
        </button>

        {/* Audio Mute & Restart */}
        <div className="grid grid-cols-2 gap-2 mb-3">
          <button
            id="btn-toggle-sound-pause"
            onClick={() => {
              soundManager.playButtonClick();
              onToggleMute();
            }}
            className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-300 hover:text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 border border-slate-700 transition-all"
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
            <span>{isMuted ? 'Unmute' : 'Audio On'}</span>
          </button>

          <button
            id="btn-restart-from-pause"
            onClick={() => {
              soundManager.playButtonClick();
              onRestart();
            }}
            className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-300 hover:text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 border border-slate-700 transition-all"
          >
            <RotateCcw className="w-4 h-4 text-sky-400" />
            <span>Restart</span>
          </button>
        </div>

        {/* Quit to Main Menu */}
        <button
          id="btn-quit-to-menu"
          onClick={() => {
            soundManager.playButtonClick();
            onHome();
          }}
          className="w-full py-2.5 px-4 rounded-xl bg-slate-950 hover:bg-slate-800 active:scale-95 text-slate-400 hover:text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 border border-slate-800 transition-all"
        >
          <Home className="w-4 h-4" />
          <span>Exit to Main Menu</span>
        </button>
      </div>
    </div>
  );
};
