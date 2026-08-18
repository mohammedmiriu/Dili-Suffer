import React, { useState } from 'react';
import { X, Sparkles, Check, Lock, ChevronRight, Zap, Shield, Magnet, FastForward } from 'lucide-react';
import { MascotSkin, HoverboardItem, PowerupUpgradeLevels, PowerupType } from '../types/game';
import { UPGRADE_PRICES } from '../game/constants';
import { soundManager } from '../audio/soundManager';

interface ShopModalProps {
  totalCoins: number;
  skins: MascotSkin[];
  hoverboards: HoverboardItem[];
  upgrades: PowerupUpgradeLevels;
  equippedSkinId: string;
  equippedHoverboardId: string;
  onEquipSkin: (skinId: string) => void;
  onBuySkin: (skinId: string) => void;
  onEquipHoverboard: (boardId: string) => void;
  onBuyHoverboard: (boardId: string) => void;
  onUpgradePowerup: (type: PowerupType) => void;
  onClose: () => void;
}

export const ShopModal: React.FC<ShopModalProps> = ({
  totalCoins,
  skins,
  hoverboards,
  upgrades,
  equippedSkinId,
  equippedHoverboardId,
  onEquipSkin,
  onBuySkin,
  onEquipHoverboard,
  onBuyHoverboard,
  onUpgradePowerup,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'skins' | 'hoverboards' | 'upgrades'>('skins');

  const powerupInfo: Record<PowerupType, { title: string; desc: string; icon: React.ReactNode }> = {
    magnet: {
      title: 'Coin Magnet',
      desc: 'Draws all nearby data coins directly to your mascot.',
      icon: <Magnet className="w-5 h-5 text-red-400" />,
    },
    jetpack: {
      title: 'Rocket Jetpack',
      desc: 'Launches mascot into the high sky lane with coin trails.',
      icon: <FastForward className="w-5 h-5 text-purple-400" />,
    },
    multiplier: {
      title: '2X Score Multiplier',
      desc: 'Doubles all score gained from distance for the duration.',
      icon: <Sparkles className="w-5 h-5 text-emerald-400" />,
    },
    super_sneakers: {
      title: 'Super Sneakers',
      desc: 'High thruster jump allowing you to leap onto train roofs.',
      icon: <Zap className="w-5 h-5 text-blue-400" />,
    },
    shield: {
      title: 'Energy Shield',
      desc: 'Protects the mascot against 1 lethal collision or crash.',
      icon: <Shield className="w-5 h-5 text-cyan-400" />,
    },
  };

  return (
    <div id="shop-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn select-none">
      <div className="relative w-full max-w-2xl max-h-[90vh] bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center pb-4 border-b border-slate-800">
          <div>
            <div className="text-[10px] font-black uppercase tracking-widest text-sky-400">
              Cybernetics & Garage
            </div>
            <h2 className="text-2xl font-black text-white">MASCOT GARAGE</h2>
          </div>

          <div className="flex items-center gap-3">
            {/* Coins Badge */}
            <div className="flex items-center gap-2 bg-slate-950 px-3.5 py-1.5 rounded-full border border-amber-500/40">
              <div className="w-5 h-5 rounded-full bg-amber-400 flex items-center justify-center text-slate-950 font-black text-xs">
                C
              </div>
              <span className="text-amber-300 font-black text-sm font-mono">
                {totalCoins.toLocaleString()}
              </span>
            </div>

            {/* Close */}
            <button
              id="btn-close-shop"
              onClick={() => {
                soundManager.playButtonClick();
                onClose();
              }}
              aria-label="Close Shop"
              className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-400 hover:text-white flex items-center justify-center transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 my-4 p-1 bg-slate-950 rounded-2xl border border-slate-800/80">
          <button
            id="tab-shop-skins"
            onClick={() => {
              soundManager.playButtonClick();
              setActiveTab('skins');
            }}
            className={`flex-1 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
              activeTab === 'skins'
                ? 'bg-sky-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            🤖 Mascot Skins
          </button>
          <button
            id="tab-shop-hoverboards"
            onClick={() => {
              soundManager.playButtonClick();
              setActiveTab('hoverboards');
            }}
            className={`flex-1 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
              activeTab === 'hoverboards'
                ? 'bg-sky-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            🛹 Hoverboards
          </button>
          <button
            id="tab-shop-upgrades"
            onClick={() => {
              soundManager.playButtonClick();
              setActiveTab('upgrades');
            }}
            className={`flex-1 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
              activeTab === 'upgrades'
                ? 'bg-sky-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            ⚡ Power Upgrades
          </button>
        </div>

        {/* Tab Content List */}
        <div className="flex-1 overflow-y-auto pr-1 space-y-3 custom-scrollbar">
          {/* 1. SKINS TAB */}
          {activeTab === 'skins' &&
            skins.map((skin) => {
              const isEquipped = skin.id === equippedSkinId;
              const canAfford = totalCoins >= skin.price;

              return (
                <div
                  key={skin.id}
                  className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all ${
                    isEquipped
                      ? 'bg-sky-950/40 border-sky-500/60'
                      : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {/* Emoji / Color Preview */}
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-md border"
                      style={{
                        backgroundColor: skin.colorScheme.primary,
                        borderColor: skin.colorScheme.glow,
                      }}
                    >
                      {skin.iconEmoji}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-white">{skin.name}</h4>
                        {isEquipped && (
                          <span className="px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 text-[10px] font-black uppercase tracking-wider border border-sky-400/40">
                            Equipped
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 max-w-xs">{skin.description}</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div>
                    {skin.unlocked ? (
                      isEquipped ? (
                        <div className="flex items-center gap-1 text-sky-400 text-xs font-bold px-3 py-1.5">
                          <Check className="w-4 h-4" /> Active
                        </div>
                      ) : (
                        <button
                          id={`btn-equip-skin-${skin.id}`}
                          onClick={() => {
                            soundManager.playButtonClick();
                            onEquipSkin(skin.id);
                          }}
                          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 active:scale-95 text-white text-xs font-black uppercase tracking-wider border border-slate-600 transition-all"
                        >
                          Equip
                        </button>
                      )
                    ) : (
                      <button
                        id={`btn-buy-skin-${skin.id}`}
                        onClick={() => {
                          soundManager.playButtonClick();
                          onBuySkin(skin.id);
                        }}
                        disabled={!canAfford}
                        className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                          canAfford
                            ? 'bg-amber-500 hover:bg-amber-400 active:scale-95 text-slate-950 shadow-md shadow-amber-500/20'
                            : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>{skin.price.toLocaleString()} Coins</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}

          {/* 2. HOVERBOARDS TAB */}
          {activeTab === 'hoverboards' &&
            hoverboards.map((board) => {
              const isEquipped = board.id === equippedHoverboardId;
              const canAfford = totalCoins >= board.price;

              return (
                <div
                  key={board.id}
                  className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all ${
                    isEquipped
                      ? 'bg-sky-950/40 border-sky-500/60'
                      : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-md border"
                      style={{
                        backgroundColor: board.color,
                        borderColor: board.trailColor,
                      }}
                    >
                      {board.iconEmoji}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-white">{board.name}</h4>
                        {isEquipped && (
                          <span className="px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 text-[10px] font-black uppercase tracking-wider border border-sky-400/40">
                            Equipped
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 max-w-xs">{board.description}</p>
                    </div>
                  </div>

                  <div>
                    {board.unlocked ? (
                      isEquipped ? (
                        <div className="flex items-center gap-1 text-sky-400 text-xs font-bold px-3 py-1.5">
                          <Check className="w-4 h-4" /> Active
                        </div>
                      ) : (
                        <button
                          id={`btn-equip-board-${board.id}`}
                          onClick={() => {
                            soundManager.playButtonClick();
                            onEquipHoverboard(board.id);
                          }}
                          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 active:scale-95 text-white text-xs font-black uppercase tracking-wider border border-slate-600 transition-all"
                        >
                          Equip
                        </button>
                      )
                    ) : (
                      <button
                        id={`btn-buy-board-${board.id}`}
                        onClick={() => {
                          soundManager.playButtonClick();
                          onBuyHoverboard(board.id);
                        }}
                        disabled={!canAfford}
                        className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                          canAfford
                            ? 'bg-amber-500 hover:bg-amber-400 active:scale-95 text-slate-950 shadow-md shadow-amber-500/20'
                            : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>{board.price.toLocaleString()} Coins</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}

          {/* 3. POWERUP UPGRADES TAB */}
          {activeTab === 'upgrades' &&
            (Object.keys(powerupInfo) as PowerupType[]).map((type) => {
              const info = powerupInfo[type];
              const currentLevel = upgrades[type] || 1;
              const isMax = currentLevel >= 5;
              const upgradeCost = isMax ? 0 : UPGRADE_PRICES[currentLevel];
              const canAfford = totalCoins >= upgradeCost;

              return (
                <div
                  key={type}
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 hover:border-slate-700 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center shadow-md">
                      {info.icon}
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-white">{info.title}</h4>
                      <p className="text-xs text-slate-400 max-w-xs">{info.desc}</p>

                      {/* Level Star Gauges */}
                      <div className="flex items-center gap-1.5 mt-2">
                        {[1, 2, 3, 4, 5].map((lvl) => (
                          <div
                            key={lvl}
                            className={`w-6 h-2 rounded-full transition-all ${
                              lvl <= currentLevel
                                ? 'bg-sky-400 shadow-sm shadow-sky-400/50'
                                : 'bg-slate-800'
                            }`}
                          />
                        ))}
                        <span className="text-[10px] font-mono text-slate-400 ml-1">
                          LVL {currentLevel}/5
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    {isMax ? (
                      <div className="px-3 py-1.5 rounded-xl bg-slate-800/80 text-emerald-400 text-xs font-black uppercase tracking-wider border border-emerald-500/30">
                        MAXED
                      </div>
                    ) : (
                      <button
                        id={`btn-upgrade-powerup-${type}`}
                        onClick={() => {
                          soundManager.playButtonClick();
                          onUpgradePowerup(type);
                        }}
                        disabled={!canAfford}
                        className={`flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                          canAfford
                            ? 'bg-amber-500 hover:bg-amber-400 active:scale-95 text-slate-950 shadow-md'
                            : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        <span>Upgrade ({upgradeCost} C)</span>
                      </button>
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
