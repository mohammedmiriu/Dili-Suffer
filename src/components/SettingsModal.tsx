import React from 'react';
import { X, Volume2, VolumeX, Keyboard, Smartphone, Trash2, HelpCircle, ShieldCheck } from 'lucide-react';
import { soundManager } from '../audio/soundManager';

interface SettingsModalProps {
  isMuted: boolean;
  sfxVolume: number;
  musicVolume: number;
  onToggleMute: () => void;
  onSetSfxVolume: (v: number) => void;
  onSetMusicVolume: (v: number) => void;
  onResetProgress: () => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isMuted,
  sfxVolume,
  musicVolume,
  onToggleMute,
  onSetSfxVolume,
  onSetMusicVolume,
  onResetProgress,
  onClose,
}) => {
  return (
    <div id="settings-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn select-none">
      <div className="relative w-full max-w-lg max-h-[90vh] bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center pb-4 border-b border-slate-800">
          <div>
            <div className="text-[10px] font-black uppercase tracking-widest text-sky-400">
              Configuration
            </div>
            <h2 className="text-xl font-black text-white">SETTINGS & CONTROLS</h2>
          </div>

          <button
            id="btn-close-settings"
            onClick={() => {
              soundManager.playButtonClick();
              onClose();
            }}
            aria-label="Close Settings"
            className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-400 hover:text-white flex items-center justify-center transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="my-4 space-y-5 overflow-y-auto pr-1">
          {/* Audio Controls */}
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-2">
              <Volume2 className="w-4 h-4 text-sky-400" />
              Audio Synthesizer
            </h3>

            {/* Mute Toggle */}
            <div className="flex items-center justify-between py-2 border-b border-slate-800/60">
              <span className="text-xs text-slate-300 font-medium">Master Sound</span>
              <button
                id="btn-toggle-master-mute"
                onClick={() => {
                  soundManager.playButtonClick();
                  onToggleMute();
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                  isMuted ? 'bg-red-500/20 text-red-400 border border-red-500/40' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                }`}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                <span>{isMuted ? 'Muted' : 'Active'}</span>
              </button>
            </div>

            {/* SFX Volume Slider */}
            <div className="py-2.5">
              <div className="flex justify-between text-xs text-slate-300 mb-1">
                <span>Sound FX (Jumps, Coins, Thrusters)</span>
                <span className="font-mono text-sky-400">{Math.round(sfxVolume * 100)}%</span>
              </div>
              <input
                id="slider-sfx-volume"
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={sfxVolume}
                disabled={isMuted}
                onChange={(e) => onSetSfxVolume(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-400"
              />
            </div>

            {/* Music Volume Slider */}
            <div className="py-2.5">
              <div className="flex justify-between text-xs text-slate-300 mb-1">
                <span>Cyber Synthwave Music</span>
                <span className="font-mono text-sky-400">{Math.round(musicVolume * 100)}%</span>
              </div>
              <input
                id="slider-music-volume"
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={musicVolume}
                disabled={isMuted}
                onChange={(e) => onSetMusicVolume(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-400"
              />
            </div>
          </div>

          {/* Controls Guide */}
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-2">
              <Keyboard className="w-4 h-4 text-sky-400" />
              How to Play & Controls
            </h3>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                <div className="font-bold text-sky-300 mb-0.5">Desktop / Keyboard</div>
                <ul className="space-y-1 text-[11px] text-slate-400">
                  <li><strong>&larr; / A :</strong> Move Left Lane</li>
                  <li><strong>&rarr; / D :</strong> Move Right Lane</li>
                  <li><strong>&uarr; / W :</strong> Jump / Thruster</li>
                  <li><strong>&darr; / S :</strong> Duck / Slide / Fast Drop</li>
                  <li><strong>Space :</strong> Summon Hoverboard</li>
                </ul>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                <div className="font-bold text-amber-300 mb-0.5">Mobile / Touch</div>
                <ul className="space-y-1 text-[11px] text-slate-400">
                  <li><strong>Swipe Left :</strong> Move Left</li>
                  <li><strong>Swipe Right :</strong> Move Right</li>
                  <li><strong>Swipe Up :</strong> Jump</li>
                  <li><strong>Swipe Down :</strong> Slide / Stomp</li>
                  <li><strong>Double-Tap :</strong> Hoverboard</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Mascot Lore */}
          <div className="p-3.5 rounded-2xl bg-sky-950/20 border border-sky-500/20 flex items-start gap-3 text-left">
            <ShieldCheck className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
            <div className="text-xs">
              <span className="font-bold text-sky-300">DLICOM Robot Mascot</span>
              <p className="text-slate-400 mt-0.5 leading-relaxed">
                Equipped with quantum ion thrusters and an anti-grav hoverboard, the DLICOM mascot navigates the high-speed transit networks of the cyber metropolis.
              </p>
            </div>
          </div>

          {/* Reset Save Data */}
          <div className="pt-2">
            <button
              id="btn-reset-game-data"
              onClick={() => {
                if (window.confirm('Reset all high scores, unlocked skins, and missions?')) {
                  onResetProgress();
                }
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-red-950/40 hover:bg-red-900/60 active:scale-95 text-red-400 hover:text-red-300 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 border border-red-800/50 transition-all"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Reset Game Progress</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
