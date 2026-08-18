import React from 'react';
import confetti from 'canvas-confetti';
import { X, Target, CheckCircle2, Gift, Sparkles } from 'lucide-react';
import { Mission } from '../types/game';
import { soundManager } from '../audio/soundManager';

interface MissionsModalProps {
  missions: Mission[];
  onClaimReward: (missionId: string) => void;
  onClose: () => void;
}

export const MissionsModal: React.FC<MissionsModalProps> = ({
  missions,
  onClaimReward,
  onClose,
}) => {
  const handleClaim = (mission: Mission) => {
    soundManager.playPowerup();
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.5 },
      colors: ['#fbbf24', '#f59e0b', '#00f5ff'],
    });
    onClaimReward(mission.id);
  };

  return (
    <div id="missions-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn select-none">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-400">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] font-black uppercase tracking-widest text-amber-400">
                Daily Directives
              </div>
              <h2 className="text-xl font-black text-white">SUBWAY MISSIONS</h2>
            </div>
          </div>

          <button
            id="btn-close-missions"
            onClick={() => {
              soundManager.playButtonClick();
              onClose();
            }}
            aria-label="Close Missions"
            className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-400 hover:text-white flex items-center justify-center transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mission Items */}
        <div className="my-4 space-y-3 max-h-[60vh] overflow-y-auto pr-1">
          {missions.map((mission) => {
            const isReadyToClaim = !mission.completed && mission.current >= mission.target;
            const progressPercent = Math.min(100, Math.floor((mission.current / mission.target) * 100));

            return (
              <div
                key={mission.id}
                className={`p-4 rounded-2xl border transition-all ${
                  mission.completed
                    ? 'bg-slate-950/40 border-slate-800/60 opacity-60'
                    : isReadyToClaim
                    ? 'bg-amber-950/30 border-amber-500/60 shadow-lg shadow-amber-500/10'
                    : 'bg-slate-950/70 border-slate-800/80'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                      {mission.title}
                      {mission.completed && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      )}
                    </h4>
                    <p className="text-xs text-slate-400 mt-0.5">{mission.description}</p>
                  </div>

                  {/* Reward Badge */}
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold whitespace-nowrap">
                    <Gift className="w-3.5 h-3.5" />
                    <span>+{mission.reward}</span>
                  </div>
                </div>

                {/* Progress Bar & Claim Button */}
                <div className="mt-3 flex items-center justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex justify-between text-[10px] font-mono text-slate-400 mb-1">
                      <span>Progress</span>
                      <span>
                        {Math.min(mission.current, mission.target)} / {mission.target} ({progressPercent}%)
                      </span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-sky-400 to-cyan-300 transition-all duration-300"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>

                  {isReadyToClaim && (
                    <button
                      id={`btn-claim-mission-${mission.id}`}
                      onClick={() => handleClaim(mission)}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 active:scale-95 text-slate-950 font-black text-xs uppercase tracking-wider shadow-md animate-bounce"
                    >
                      CLAIM
                    </button>
                  )}

                  {mission.completed && (
                    <span className="text-xs font-bold text-emerald-400 px-3 py-1">
                      COMPLETED
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
