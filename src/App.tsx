/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { GameEngine } from './game/gameEngine';
import {
  DEFAULT_SKINS,
  DEFAULT_HOVERBOARDS,
  INITIAL_POWERUP_UPGRADES,
  INITIAL_MISSIONS,
  UPGRADE_PRICES,
} from './game/constants';
import {
  GameState,
  MascotSkin,
  HoverboardItem,
  PowerupState,
  PowerupUpgradeLevels,
  Mission,
  GameStats,
  PowerupType,
} from './types/game';
import { GameCanvas } from './components/GameCanvas';
import { HUD } from './components/HUD';
import { MainMenu } from './components/MainMenu';
import { GameOverModal } from './components/GameOverModal';
import { ShopModal } from './components/ShopModal';
import { MissionsModal } from './components/MissionsModal';
import { SettingsModal } from './components/SettingsModal';
import { PauseModal } from './components/PauseModal';
import { soundManager } from './audio/soundManager';

const STORAGE_KEY = 'dili_surfer_save_v1';

export default function App() {
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<GameEngine | null>(null);
  const [engineInstance, setEngineInstance] = useState<GameEngine | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  // Game UI State
  const [gameState, setGameState] = useState<GameState>('MENU');
  const [score, setScore] = useState<number>(0);
  const [highScore, setHighScore] = useState<number>(0);
  const [distance, setDistance] = useState<number>(0);
  const [coinsThisRun, setCoinsThisRun] = useState<number>(0);
  const [totalCoins, setTotalCoins] = useState<number>(0);
  const [multiplier, setMultiplier] = useState<number>(1);
  const [activePowerups, setActivePowerups] = useState<PowerupState[]>([]);
  const [isHoverboardActive, setIsHoverboardActive] = useState<boolean>(false);
  const [hoverboardTimeLeft, setHoverboardTimeLeft] = useState<number>(0);
  const [isNewHighScore, setIsNewHighScore] = useState<boolean>(false);

  // Shop & Customization
  const [skins, setSkins] = useState<MascotSkin[]>(DEFAULT_SKINS);
  const [equippedSkinId, setEquippedSkinId] = useState<string>('dlicom-classic');
  const [hoverboards, setHoverboards] = useState<HoverboardItem[]>(DEFAULT_HOVERBOARDS);
  const [equippedHoverboardId, setEquippedHoverboardId] = useState<string>('board-cyber-cruiser');
  const [upgrades, setUpgrades] = useState<PowerupUpgradeLevels>(INITIAL_POWERUP_UPGRADES);

  // Missions & Stats
  const [missions, setMissions] = useState<Mission[]>(INITIAL_MISSIONS);
  const [stats, setStats] = useState<GameStats>({
    highScore: 0,
    totalCoins: 0,
    totalRuns: 0,
    totalDistance: 0,
    trainsDodged: 0,
    powerupsCollected: 0,
  });

  // Settings
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [sfxVolume, setSfxVolume] = useState<number>(0.8);
  const [musicVolume, setMusicVolume] = useState<number>(0.5);

  // Load Saved Game Data
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const data = JSON.parse(saved);
        if (data.highScore !== undefined) setHighScore(data.highScore);
        if (data.totalCoins !== undefined) setTotalCoins(data.totalCoins);
        if (data.equippedSkinId) setEquippedSkinId(data.equippedSkinId);
        if (data.equippedHoverboardId) setEquippedHoverboardId(data.equippedHoverboardId);
        if (data.upgrades) setUpgrades(data.upgrades);
        if (data.stats) setStats(data.stats);

        if (data.unlockedSkins) {
          setSkins((prev) =>
            prev.map((s) => ({
              ...s,
              unlocked: data.unlockedSkins.includes(s.id),
            }))
          );
        }
        if (data.unlockedHoverboards) {
          setHoverboards((prev) =>
            prev.map((b) => ({
              ...b,
              unlocked: data.unlockedHoverboards.includes(b.id),
            }))
          );
        }
        if (data.missions) {
          setMissions(data.missions);
        }
      }
    } catch (e) {
      console.warn('Failed to load save state', e);
    }
  }, []);

  // Save Game Data helper
  const saveGameData = () => {
    try {
      const dataToSave = {
        highScore,
        totalCoins,
        equippedSkinId,
        equippedHoverboardId,
        upgrades,
        stats,
        unlockedSkins: skins.filter((s) => s.unlocked).map((s) => s.id),
        unlockedHoverboards: hoverboards.filter((b) => b.unlocked).map((b) => b.id),
        missions,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
    } catch (e) {
      console.warn('Failed to save data', e);
    }
  };

  useEffect(() => {
    saveGameData();
  }, [highScore, totalCoins, equippedSkinId, equippedHoverboardId, upgrades, stats, skins, hoverboards, missions]);

  // Current selected skin & hoverboard
  const currentSkin = skins.find((s) => s.id === equippedSkinId) || skins[0];
  const currentHoverboard = hoverboards.find((b) => b.id === equippedHoverboardId) || hoverboards[0];

  // Initialize Game Engine on Mount
  useEffect(() => {
    if (!canvasContainerRef.current) return;

    const engine = new GameEngine(
      canvasContainerRef.current,
      currentSkin,
      currentHoverboard,
      upgrades,
      {
        onScoreUpdate: (newScore, newDistance, newCoins, newMultiplier) => {
          setScore(newScore);
          setDistance(newDistance);
          setCoinsThisRun(newCoins);
          setMultiplier(newMultiplier);
        },
        onPowerupUpdate: (powerupList) => {
          setActivePowerups(powerupList);
        },
        onHoverboardUpdate: (active, timeLeft) => {
          setIsHoverboardActive(active);
          setHoverboardTimeLeft(timeLeft);
        },
        onGameOver: (finalScore, finalDistance, finalCoins) => {
          handleGameOver(finalScore, finalDistance, finalCoins);
        },
        onMissionProgress: (type, count) => {
          handleMissionProgress(type, count);
        },
      }
    );

    engineRef.current = engine;
    setEngineInstance(engine);

    // Handle Window Resize
    const handleResize = () => {
      if (canvasContainerRef.current && engineRef.current) {
        engineRef.current.handleResize(
          canvasContainerRef.current.clientWidth,
          canvasContainerRef.current.clientHeight
        );
      }
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    lastTimeRef.current = performance.now();
    const loop = (time: number) => {
      const delta = Math.min(0.1, (time - lastTimeRef.current) / 1000);
      lastTimeRef.current = time;

      if (engineRef.current) {
        engineRef.current.update(delta);
      }

      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
      engine.dispose();
    };
  }, []);

  // Update Engine when equipped gear or upgrades change
  useEffect(() => {
    if (engineRef.current) {
      engineRef.current.setSkin(currentSkin);
      engineRef.current.setHoverboard(currentHoverboard);
      engineRef.current.setUpgrades(upgrades);
    }
  }, [currentSkin, currentHoverboard, upgrades]);

  // Mission Progress Handler
  const handleMissionProgress = (type: Mission['type'], count: number) => {
    setMissions((prev) =>
      prev.map((m) => {
        if (m.type === type && !m.completed) {
          const newCurrent = m.current + count;
          return {
            ...m,
            current: newCurrent,
          };
        }
        return m;
      })
    );
  };

  // Game Over Handler
  const handleGameOver = (finalScore: number, finalDistance: number, finalCoins: number) => {
    const isNewHigh = finalScore > highScore;
    if (isNewHigh) {
      setHighScore(finalScore);
      setIsNewHighScore(true);
    } else {
      setIsNewHighScore(false);
    }

    setTotalCoins((prev) => prev + finalCoins);
    setStats((prev) => ({
      ...prev,
      highScore: Math.max(prev.highScore, finalScore),
      totalCoins: prev.totalCoins + finalCoins,
      totalRuns: prev.totalRuns + 1,
      totalDistance: prev.totalDistance + finalDistance,
    }));

    setGameState('GAMEOVER');
  };

  // Game Action Handlers
  const handleStartGame = () => {
    soundManager.playButtonClick();
    if (engineRef.current) {
      engineRef.current.startRun();
    }
    setGameState('PLAYING');
  };

  const handlePause = () => {
    soundManager.playButtonClick();
    if (engineRef.current) {
      engineRef.current.isRunning = false;
      soundManager.stopMusic();
    }
    setGameState('PAUSED');
  };

  const handleResume = () => {
    if (engineRef.current) {
      engineRef.current.isRunning = true;
      soundManager.startMusic();
    }
    setGameState('PLAYING');
  };

  const handleRestart = () => {
    if (engineRef.current) {
      engineRef.current.startRun();
    }
    setGameState('PLAYING');
  };

  const handleRevive = () => {
    const REVIVE_COST = 50;
    if (totalCoins >= REVIVE_COST) {
      setTotalCoins((prev) => prev - REVIVE_COST);
      if (engineRef.current) {
        engineRef.current.revive();
      }
      setGameState('PLAYING');
    }
  };

  const handleHome = () => {
    if (engineRef.current) {
      engineRef.current.stopRun();
    }
    setGameState('MENU');
  };

  // Shop Handlers
  const handleEquipSkin = (skinId: string) => {
    setEquippedSkinId(skinId);
  };

  const handleBuySkin = (skinId: string) => {
    const targetSkin = skins.find((s) => s.id === skinId);
    if (!targetSkin || targetSkin.unlocked || totalCoins < targetSkin.price) return;

    setTotalCoins((prev) => prev - targetSkin.price);
    setSkins((prev) =>
      prev.map((s) => (s.id === skinId ? { ...s, unlocked: true } : s))
    );
    setEquippedSkinId(skinId);
    soundManager.playPowerup();
  };

  const handleEquipHoverboard = (boardId: string) => {
    setEquippedHoverboardId(boardId);
  };

  const handleBuyHoverboard = (boardId: string) => {
    const targetBoard = hoverboards.find((b) => b.id === boardId);
    if (!targetBoard || targetBoard.unlocked || totalCoins < targetBoard.price) return;

    setTotalCoins((prev) => prev - targetBoard.price);
    setHoverboards((prev) =>
      prev.map((b) => (b.id === boardId ? { ...b, unlocked: true } : b))
    );
    setEquippedHoverboardId(boardId);
    soundManager.playPowerup();
  };

  const handleUpgradePowerup = (type: PowerupType) => {
    const currentLevel = upgrades[type] || 1;
    if (currentLevel >= 5) return;
    const cost = UPGRADE_PRICES[currentLevel];
    if (totalCoins < cost) return;

    setTotalCoins((prev) => prev - cost);
    setUpgrades((prev) => ({
      ...prev,
      [type]: currentLevel + 1,
    }));
    soundManager.playPowerup();
  };

  // Missions Handler
  const handleClaimMissionReward = (missionId: string) => {
    const m = missions.find((item) => item.id === missionId);
    if (!m || m.completed || m.current < m.target) return;

    setTotalCoins((prev) => prev + m.reward);
    setMissions((prev) =>
      prev.map((item) => (item.id === missionId ? { ...item, completed: true } : item))
    );
  };

  // Settings Handlers
  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    soundManager.setMuted(nextMuted);
  };

  const handleSetSfxVolume = (vol: number) => {
    setSfxVolume(vol);
    soundManager.setSfxVolume(vol);
  };

  const handleSetMusicVolume = (vol: number) => {
    setMusicVolume(vol);
    soundManager.setMusicVolume(vol);
  };

  const handleResetProgress = () => {
    localStorage.removeItem(STORAGE_KEY);
    setHighScore(0);
    setTotalCoins(0);
    setEquippedSkinId('dlicom-classic');
    setEquippedHoverboardId('board-cyber-cruiser');
    setSkins(DEFAULT_SKINS);
    setHoverboards(DEFAULT_HOVERBOARDS);
    setUpgrades(INITIAL_POWERUP_UPGRADES);
    setMissions(INITIAL_MISSIONS);
    setStats({
      highScore: 0,
      totalCoins: 0,
      totalRuns: 0,
      totalDistance: 0,
      trainsDodged: 0,
      powerupsCollected: 0,
    });
    setGameState('MENU');
  };

  return (
    <div id="dili-surfer-app" className="relative w-screen h-screen bg-slate-950 text-white overflow-hidden select-none font-sans">
      {/* 3D Three.js WebGL Canvas Engine */}
      <div
        id="canvas-3d-container"
        ref={canvasContainerRef}
        className="absolute inset-0 z-0 w-full h-full"
      >
        <GameCanvas
          engine={engineInstance}
          isPlaying={gameState === 'PLAYING'}
          onDoubleTap={() => engineInstance?.activateHoverboard()}
        />
      </div>

      {/* IN-GAME HUD OVERLAY */}
      {gameState === 'PLAYING' && (
        <HUD
          score={score}
          highScore={highScore}
          distance={distance}
          coins={coinsThisRun}
          multiplier={multiplier}
          activePowerups={activePowerups}
          isHoverboardActive={isHoverboardActive}
          hoverboardTimeLeft={hoverboardTimeLeft}
          onPause={handlePause}
          onActivateHoverboard={() => engineRef.current?.activateHoverboard()}
        />
      )}

      {/* MAIN MENU OVERLAY */}
      {gameState === 'MENU' && (
        <MainMenu
          highScore={highScore}
          totalCoins={totalCoins}
          currentSkin={currentSkin}
          currentHoverboard={currentHoverboard}
          stats={stats}
          onPlay={handleStartGame}
          onOpenShop={() => setGameState('SHOP')}
          onOpenMissions={() => setGameState('MISSIONS')}
          onOpenSettings={() => setGameState('SETTINGS')}
        />
      )}

      {/* PAUSE MODAL */}
      {gameState === 'PAUSED' && (
        <PauseModal
          score={score}
          distance={distance}
          coins={coinsThisRun}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
          onResume={handleResume}
          onRestart={handleRestart}
          onHome={handleHome}
        />
      )}

      {/* GAME OVER MODAL */}
      {gameState === 'GAMEOVER' && (
        <GameOverModal
          score={score}
          highScore={highScore}
          distance={distance}
          coinsEarned={coinsThisRun}
          totalCoins={totalCoins}
          isNewHighScore={isNewHighScore}
          onRestart={handleRestart}
          onRevive={handleRevive}
          onOpenShop={() => setGameState('SHOP')}
          onHome={handleHome}
        />
      )}

      {/* SHOP / MASCOT GARAGE MODAL */}
      {gameState === 'SHOP' && (
        <ShopModal
          totalCoins={totalCoins}
          skins={skins}
          hoverboards={hoverboards}
          upgrades={upgrades}
          equippedSkinId={equippedSkinId}
          equippedHoverboardId={equippedHoverboardId}
          onEquipSkin={handleEquipSkin}
          onBuySkin={handleBuySkin}
          onEquipHoverboard={handleEquipHoverboard}
          onBuyHoverboard={handleBuyHoverboard}
          onUpgradePowerup={handleUpgradePowerup}
          onClose={() => setGameState(gameState === 'SHOP' ? 'MENU' : gameState)}
        />
      )}

      {/* MISSIONS MODAL */}
      {gameState === 'MISSIONS' && (
        <MissionsModal
          missions={missions}
          onClaimReward={handleClaimMissionReward}
          onClose={() => setGameState('MENU')}
        />
      )}

      {/* SETTINGS MODAL */}
      {gameState === 'SETTINGS' && (
        <SettingsModal
          isMuted={isMuted}
          sfxVolume={sfxVolume}
          musicVolume={musicVolume}
          onToggleMute={handleToggleMute}
          onSetSfxVolume={handleSetSfxVolume}
          onSetMusicVolume={handleSetMusicVolume}
          onResetProgress={handleResetProgress}
          onClose={() => setGameState('MENU')}
        />
      )}
    </div>
  );
}
