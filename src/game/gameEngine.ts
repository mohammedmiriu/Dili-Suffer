import * as THREE from 'three';
import { GAME_CONSTANTS } from './constants';
import { RobotMeshComponents, createDLICOMRobot, updateRobotAppearance } from './robotMesh';
import { WorldManager, ObstacleEntity } from './worldMesh';
import { soundManager } from '../audio/soundManager';
import {
  MascotSkin,
  HoverboardItem,
  PowerupType,
  PowerupState,
  PowerupUpgradeLevels,
  Mission,
} from '../types/game';

export interface GameEngineCallbacks {
  onScoreUpdate: (score: number, distance: number, coins: number, multiplier: number) => void;
  onPowerupUpdate: (powerups: PowerupState[]) => void;
  onHoverboardUpdate: (active: boolean, timeLeft: number) => void;
  onGameOver: (finalScore: number, distance: number, coins: number, isNewHighScore: boolean) => void;
  onMissionProgress: (type: Mission['type'], count: number) => void;
}

export class GameEngine {
  public scene: THREE.Scene;
  public camera: THREE.PerspectiveCamera;
  public renderer: THREE.WebGLRenderer | null = null;
  public worldManager: WorldManager;
  public robotComponents: RobotMeshComponents;

  // Player State
  public currentLane: number = 0; // -1 (Left), 0 (Middle), 1 (Right)
  public targetLaneX: number = 0;
  public playerPos: THREE.Vector3 = new THREE.Vector3(0, 0, 0);
  public playerVelocityY: number = 0;
  public isJumping: boolean = false;
  public isSliding: boolean = false;
  public slideTimer: number = 0;
  public isOnTrainRoof: boolean = false;
  public currentGroundY: number = 0;

  // Hoverboard & Shield
  public isHoverboardActive: boolean = false;
  public hoverboardTimer: number = 0;
  public hoverboardDuration: number = 20;
  public hasShield: boolean = false;

  // Power-up States
  public activePowerups: Map<PowerupType, PowerupState> = new Map();
  public upgradeLevels: PowerupUpgradeLevels;

  // Run Stats
  public score: number = 0;
  public distance: number = 0;
  public coinsThisRun: number = 0;
  public baseMultiplier: number = 1;
  public currentSpeed: number = GAME_CONSTANTS.INITIAL_SPEED;
  public isRunning: boolean = false;
  public isInvulnerable: boolean = false;
  public invulnerableTimer: number = 0;

  // Mascot & Equipment
  public currentSkin: MascotSkin;
  public currentHoverboard: HoverboardItem;

  // Animation cycle timers
  private runAnimTime: number = 0;
  private coinComboCounter: number = 0;
  private lastCoinTime: number = 0;
  private lastCallbackTime: number = 0;
  private callbacks: GameEngineCallbacks;

  // Lighting
  public dirLight!: THREE.DirectionalLight;
  public ambientLight!: THREE.AmbientLight;

  constructor(
    container: HTMLElement,
    skin: MascotSkin,
    hoverboard: HoverboardItem,
    upgrades: PowerupUpgradeLevels,
    callbacks: GameEngineCallbacks
  ) {
    this.currentSkin = skin;
    this.currentHoverboard = hoverboard;
    this.upgradeLevels = upgrades;
    this.callbacks = callbacks;

    // 1. Setup Three.js Scene & Camera
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x050914); // Deep cyber night
    this.scene.fog = new THREE.Fog(0x050914, 70, 420);

    const aspect = container.clientWidth / container.clientHeight;
    this.camera = new THREE.PerspectiveCamera(65, aspect, 0.1, 500);
    this.camera.position.set(0, 4.6, 7.6);
    this.camera.lookAt(0, 2.0, -10);

    // 2. Setup Lighting
    this.setupLighting();

    // 3. Initialize World & DLICOM Robot Mascot
    this.worldManager = new WorldManager(this.scene);
    this.robotComponents = createDLICOMRobot(skin, hoverboard);
    this.scene.add(this.robotComponents.group);

    // 4. Setup Renderer
    this.setupRenderer(container);

    // 5. Initialize Powerups map
    const types: PowerupType[] = ['magnet', 'jetpack', 'multiplier', 'super_sneakers', 'shield'];
    types.forEach((type) => {
      this.activePowerups.set(type, {
        type,
        duration: this.getPowerupDuration(type),
        timeLeft: 0,
        active: false,
      });
    });
  }

  private setupLighting() {
    this.ambientLight = new THREE.AmbientLight(0xdbeafe, 0.8);
    this.scene.add(this.ambientLight);

    this.dirLight = new THREE.DirectionalLight(0x38bdf8, 1.3);
    this.dirLight.position.set(15, 25, 10);
    this.dirLight.castShadow = true;
    this.dirLight.shadow.mapSize.width = 1024;
    this.dirLight.shadow.mapSize.height = 1024;
    this.dirLight.shadow.camera.near = 0.5;
    this.dirLight.shadow.camera.far = 80;
    this.dirLight.shadow.camera.left = -20;
    this.dirLight.shadow.camera.right = 20;
    this.dirLight.shadow.camera.top = 20;
    this.dirLight.shadow.camera.bottom = -20;
    this.scene.add(this.dirLight);

    const cyanPoint = new THREE.PointLight(0x00f5ff, 1.8, 45);
    cyanPoint.position.set(0, 6, 0);
    this.scene.add(cyanPoint);
  }

  private setupRenderer(container: HTMLElement) {
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      stencil: false,
    });
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    
    this.renderer.domElement.style.position = 'absolute';
    this.renderer.domElement.style.top = '0';
    this.renderer.domElement.style.left = '0';
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.zIndex = '0';

    container.appendChild(this.renderer.domElement);
  }

  public handleResize(width: number, height: number) {
    if (!this.renderer || !this.camera) return;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  public setSkin(skin: MascotSkin) {
    this.currentSkin = skin;
    updateRobotAppearance(this.robotComponents, this.currentSkin, this.currentHoverboard);
  }

  public setHoverboard(hoverboard: HoverboardItem) {
    this.currentHoverboard = hoverboard;
    updateRobotAppearance(this.robotComponents, this.currentSkin, this.currentHoverboard);
  }

  public setUpgrades(upgrades: PowerupUpgradeLevels) {
    this.upgradeLevels = upgrades;
  }

  private getPowerupDuration(type: PowerupType): number {
    const base = GAME_CONSTANTS.POWERUP_BASE_DURATIONS[type];
    const lvl = this.upgradeLevels[type] || 1;
    return base + (lvl - 1) * GAME_CONSTANTS.POWERUP_UPGRADE_BONUS;
  }

  // --- CONTROLS ---

  public moveLeft() {
    if (!this.isRunning) return;
    if (this.currentLane > -1) {
      this.currentLane--;
      this.targetLaneX = GAME_CONSTANTS.LANES[this.currentLane + 1];
      soundManager.playLaneChange();
    }
  }

  public moveRight() {
    if (!this.isRunning) return;
    if (this.currentLane < 1) {
      this.currentLane++;
      this.targetLaneX = GAME_CONSTANTS.LANES[this.currentLane + 1];
      soundManager.playLaneChange();
    }
  }

  public jump() {
    if (!this.isRunning) return;

    const isGrounded = Math.abs(this.playerPos.y - this.currentGroundY) < 0.15;
    if (isGrounded || this.activePowerups.get('jetpack')?.active) {
      const hasSneakers = this.activePowerups.get('super_sneakers')?.active;
      this.playerVelocityY = hasSneakers
        ? GAME_CONSTANTS.SUPER_JUMP_VELOCITY
        : GAME_CONSTANTS.JUMP_VELOCITY;
      this.isJumping = true;
      this.isSliding = false;
      this.slideTimer = 0;

      if (hasSneakers) {
        soundManager.playSuperJump();
      } else {
        soundManager.playJump();
      }

      this.callbacks.onMissionProgress('jump', 1);
    }
  }

  public slide() {
    if (!this.isRunning) return;

    if (this.playerPos.y > this.currentGroundY + 0.3) {
      this.playerVelocityY = GAME_CONSTANTS.FAST_FALL_VELOCITY;
      soundManager.playSlide();
    }

    this.isSliding = true;
    this.slideTimer = GAME_CONSTANTS.SLIDE_DURATION;
    soundManager.playSlide();
    this.callbacks.onMissionProgress('slide', 1);
  }

  public activateHoverboard(): boolean {
    if (!this.isRunning) return false;
    if (this.isHoverboardActive) return false;

    this.isHoverboardActive = true;
    this.hoverboardTimer = this.hoverboardDuration;
    this.robotComponents.hoverboardGroup.visible = true;
    soundManager.playHoverboard();
    this.callbacks.onMissionProgress('hoverboard', 1);
    this.notifyCallbacks(true);
    return true;
  }

  // --- GAME LIFECYCLE ---

  public startRun() {
    this.isRunning = true;
    this.score = 0;
    this.distance = 0;
    this.coinsThisRun = 0;
    this.currentSpeed = GAME_CONSTANTS.INITIAL_SPEED;
    this.currentLane = 0;
    this.targetLaneX = 0;
    this.playerPos.set(0, 0, 0);
    this.playerVelocityY = 0;
    this.isJumping = false;
    this.isSliding = false;
    this.slideTimer = 0;
    this.isOnTrainRoof = false;
    this.currentGroundY = 0;
    this.isHoverboardActive = false;
    this.hoverboardTimer = 0;
    this.isInvulnerable = false;
    this.invulnerableTimer = 0;

    this.activePowerups.forEach((p) => {
      p.active = false;
      p.timeLeft = 0;
    });

    this.robotComponents.hoverboardGroup.visible = false;
    this.robotComponents.shieldSphere.visible = false;
    this.robotComponents.magnetEffect.visible = false;

    this.worldManager.reset(0);
    soundManager.startMusic();
  }

  public stopRun() {
    this.isRunning = false;
    soundManager.stopMusic();
  }

  // --- MAIN LOOP UPDATE ---

  public update(delta: number) {
    const clampedDelta = Math.min(delta, 0.045);

    if (!this.isRunning) {
      this.updateIdleAnimation(clampedDelta);
      if (this.renderer) {
        this.renderer.render(this.scene, this.camera);
      }
      return;
    }

    // 1. Speed and Distance
    this.currentSpeed = Math.min(
      GAME_CONSTANTS.MAX_SPEED,
      this.currentSpeed + GAME_CONSTANTS.ACCELERATION * clampedDelta
    );

    const forwardStep = this.currentSpeed * clampedDelta;
    this.distance += forwardStep;
    this.playerPos.z -= forwardStep;

    // 2. Score
    const isMultiplierActive = this.activePowerups.get('multiplier')?.active;
    const activeMultiplier = (this.baseMultiplier * (isMultiplierActive ? 2 : 1));
    this.score += Math.floor(forwardStep * GAME_CONSTANTS.SCORE_DISTANCE_SCALE * activeMultiplier);

    // 3. Lane Switching Snappy Exponential Lerp
    const laneDiff = this.targetLaneX - this.playerPos.x;
    if (Math.abs(laneDiff) < 0.02) {
      this.playerPos.x = this.targetLaneX;
    } else {
      this.playerPos.x += laneDiff * (1 - Math.exp(-GAME_CONSTANTS.LANE_SWITCH_SPEED * clampedDelta));
    }

    // 4. Power-up Timers
    this.updatePowerupTimers(clampedDelta);

    // 5. Physics (Train roof & Jetpack)
    this.updatePhysics(clampedDelta);

    // 6. Sliding Timer
    if (this.isSliding) {
      this.slideTimer -= clampedDelta;
      if (this.slideTimer <= 0) {
        this.isSliding = false;
      }
    }

    // 7. Invulnerability Blink
    if (this.isInvulnerable) {
      this.invulnerableTimer -= clampedDelta;
      this.robotComponents.group.visible = Math.floor(Date.now() / 80) % 2 === 0;
      if (this.invulnerableTimer <= 0) {
        this.isInvulnerable = false;
        this.robotComponents.group.visible = true;
      }
    }

    // 8. Update World (Spawns, Recycles, Moving Trains, City Animations)
    this.worldManager.updateWorld(this.playerPos.z, clampedDelta);

    // 9. Collectibles Pickup & Magnet
    this.updateCollectibles(clampedDelta);

    // 10. Obstacle Collisions
    this.checkObstacleCollisions();

    // 11. Mascot Rig & Cape Dynamic Animations
    this.updateRobotAnimations(clampedDelta);

    // 12. Camera Follow
    this.updateCamera(clampedDelta);

    // 13. Throttled Callbacks to avoid React re-render lag
    const now = performance.now();
    if (now - this.lastCallbackTime > 60) {
      this.notifyCallbacks(false);
      this.lastCallbackTime = now;
    }

    // 14. Render
    if (this.renderer) {
      this.renderer.render(this.scene, this.camera);
    }
  }

  private updatePowerupTimers(delta: number) {
    this.activePowerups.forEach((powerup) => {
      if (powerup.active) {
        powerup.timeLeft -= delta;
        if (powerup.timeLeft <= 0) {
          powerup.active = false;
          powerup.timeLeft = 0;
          if (powerup.type === 'shield') {
            this.robotComponents.shieldSphere.visible = false;
          }
          if (powerup.type === 'magnet') {
            this.robotComponents.magnetEffect.visible = false;
          }
        }
      }
    });

    if (this.isHoverboardActive) {
      this.hoverboardTimer -= delta;
      if (this.hoverboardTimer <= 0) {
        this.isHoverboardActive = false;
        this.robotComponents.hoverboardGroup.visible = false;
      }
    }
  }

  private updatePhysics(delta: number) {
    const isJetpack = this.activePowerups.get('jetpack')?.active;

    if (isJetpack) {
      this.playerPos.y += (GAME_CONSTANTS.JETPACK_HEIGHT - this.playerPos.y) * 5 * delta;
      this.playerVelocityY = 0;
      this.currentGroundY = GAME_CONSTANTS.JETPACK_HEIGHT;
      this.isOnTrainRoof = false;
      return;
    }

    // Check if player is above a train roof in the current lane
    let onTrain: ObstacleEntity | null = null;
    for (const obs of this.worldManager.obstacles) {
      if (obs.type.startsWith('train')) {
        const trainZ = obs.position.z;
        const halfLen = (obs.length || 26) / 2;
        const laneX = GAME_CONSTANTS.LANES[obs.lane + 1];

        if (
          Math.abs(this.playerPos.x - laneX) < 1.35 &&
          this.playerPos.z <= trainZ + halfLen &&
          this.playerPos.z >= trainZ - halfLen
        ) {
          if (this.playerPos.y >= (obs.height || GAME_CONSTANTS.TRAIN_HEIGHT) - 0.4) {
            onTrain = obs;
            break;
          }
        }
      }
    }

    if (onTrain) {
      this.currentGroundY = onTrain.height || GAME_CONSTANTS.TRAIN_HEIGHT;
      if (!this.isOnTrainRoof) {
        this.isOnTrainRoof = true;
        this.callbacks.onMissionProgress('train_roof', 1);
      }
    } else {
      this.currentGroundY = GAME_CONSTANTS.GROUND_Y;
      this.isOnTrainRoof = false;
    }

    // Gravity
    this.playerVelocityY += GAME_CONSTANTS.GRAVITY * delta;
    this.playerPos.y += this.playerVelocityY * delta;

    if (this.playerPos.y <= this.currentGroundY) {
      this.playerPos.y = this.currentGroundY;
      this.playerVelocityY = 0;
      this.isJumping = false;
    }
  }

  private updateCollectibles(delta: number) {
    const isMagnet = this.activePowerups.get('magnet')?.active;
    const magnetRadius = 18;
    const playerCenter = new THREE.Vector3(this.playerPos.x, this.playerPos.y + 1.1, this.playerPos.z);

    this.worldManager.collectibles.forEach((item) => {
      if (item.collected) return;

      const itemPos = item.position;

      if (isMagnet && item.type === 'coin') {
        const dist = playerCenter.distanceTo(itemPos);
        if (dist < magnetRadius) {
          const dir = new THREE.Vector3().subVectors(playerCenter, itemPos).normalize();
          itemPos.addScaledVector(dir, 40 * delta);
          item.mesh.position.copy(itemPos);
        }
      }

      const distToPlayer = playerCenter.distanceTo(itemPos);
      if (distToPlayer < 1.5) {
        item.collected = true;
        this.scene.remove(item.mesh);

        if (item.type === 'coin') {
          this.coinsThisRun += GAME_CONSTANTS.COIN_VALUE;
          const now = Date.now();
          if (now - this.lastCoinTime < 450) {
            this.coinComboCounter++;
          } else {
            this.coinComboCounter = 0;
          }
          this.lastCoinTime = now;
          soundManager.playCoin(this.coinComboCounter);
          this.callbacks.onMissionProgress('coins', 1);
        } else {
          this.activatePowerup(item.type as PowerupType);
          soundManager.playPowerup();
          this.callbacks.onMissionProgress('powerups', 1);
        }
      }
    });
  }

  private activatePowerup(type: PowerupType) {
    const duration = this.getPowerupDuration(type);
    const pState = this.activePowerups.get(type);
    if (pState) {
      pState.active = true;
      pState.duration = duration;
      pState.timeLeft = duration;
    }

    if (type === 'shield') {
      this.robotComponents.shieldSphere.visible = true;
    }
    if (type === 'magnet') {
      this.robotComponents.magnetEffect.visible = true;
    }
    this.notifyCallbacks(true);
  }

  private checkObstacleCollisions() {
    if (this.isInvulnerable) return;
    if (this.activePowerups.get('jetpack')?.active) return;

    const playerBox = new THREE.Box3();
    const hitHeight = this.isSliding ? 0.7 : 1.85;
    const halfWidth = 0.38; // Clean hitbox width so changing lanes adjacent to obstacles is smooth
    const halfDepth = 0.35;

    playerBox.min.set(
      this.playerPos.x - halfWidth,
      this.playerPos.y + 0.05,
      this.playerPos.z - halfDepth
    );
    playerBox.max.set(
      this.playerPos.x + halfWidth,
      this.playerPos.y + hitHeight,
      this.playerPos.z + halfDepth
    );

    for (const obs of this.worldManager.obstacles) {
      const laneX = GAME_CONSTANTS.LANES[obs.lane + 1];

      // Exact physical obstacle AABB (avoiding decorative headlight beam inflation)
      if (obs.type === 'low_barrier') {
        obs.boundingBox.min.set(laneX - 0.95, 0, obs.position.z - 0.35);
        obs.boundingBox.max.set(laneX + 0.95, 1.05, obs.position.z + 0.35);
      } else if (obs.type === 'high_barrier') {
        obs.boundingBox.min.set(laneX - 1.0, 1.45, obs.position.z - 0.35);
        obs.boundingBox.max.set(laneX + 1.0, 3.2, obs.position.z + 0.35);
      } else if (obs.type.startsWith('train')) {
        const halfLen = (obs.length || 26) / 2;
        obs.boundingBox.min.set(laneX - 1.08, 0, obs.position.z - halfLen);
        obs.boundingBox.max.set(laneX + 1.08, obs.height || GAME_CONSTANTS.TRAIN_HEIGHT, obs.position.z + halfLen);
      } else {
        obs.boundingBox.setFromObject(obs.mesh);
      }

      if (playerBox.intersectsBox(obs.boundingBox)) {
        // Train with Launch Ramp
        if (obs.type === 'train_with_ramp' && obs.hasRamp) {
          const trainFrontZ = obs.position.z + (obs.length || 26) / 2;
          if (this.playerPos.z >= trainFrontZ - 3.8) {
            this.playerVelocityY = 15;
            continue;
          }
        }

        // Low barrier when jumped over
        if (obs.type === 'low_barrier') {
          if (this.playerPos.y >= 0.95) {
            continue;
          }
        }

        // High barrier when slid under
        if (obs.type === 'high_barrier') {
          if (this.isSliding && this.playerPos.y <= 0.6) {
            continue;
          }
        }

        // Hoverboard or Shield crash protection
        if (this.isHoverboardActive) {
          this.isHoverboardActive = false;
          this.robotComponents.hoverboardGroup.visible = false;
          soundManager.playShieldBreak();
          this.triggerInvulnerability(1.8);
          this.scene.remove(obs.mesh);
          obs.position.z = 9999;
          return;
        }

        if (this.activePowerups.get('shield')?.active) {
          const s = this.activePowerups.get('shield');
          if (s) s.active = false;
          this.robotComponents.shieldSphere.visible = false;
          soundManager.playShieldBreak();
          this.triggerInvulnerability(1.8);
          this.scene.remove(obs.mesh);
          obs.position.z = 9999;
          return;
        }

        // Fatal crash
        this.triggerGameOver();
        return;
      }
    }
  }

  private triggerInvulnerability(duration: number) {
    this.isInvulnerable = true;
    this.invulnerableTimer = duration;
  }

  private triggerGameOver() {
    this.isRunning = false;
    soundManager.playCrash();
    soundManager.stopMusic();

    this.callbacks.onMissionProgress('score', this.score);
    this.callbacks.onMissionProgress('distance', Math.floor(this.distance));

    this.callbacks.onGameOver(this.score, Math.floor(this.distance), this.coinsThisRun, false);
  }

  // --- CHARACTER & CAPE RIG ANIMATIONS ---

  private updateRobotAnimations(delta: number) {
    const rc = this.robotComponents;
    rc.group.position.copy(this.playerPos);

    // Lean into lane switch
    const laneOffset = this.targetLaneX - this.playerPos.x;
    // When running forward down -Z, character faces -Z (Math.PI)
    rc.group.rotation.y = Math.PI + laneOffset * 0.28;
    rc.group.rotation.z = -laneOffset * 0.16;

    // Speech bubble face floating bobbing inside glass dome
    rc.innerFaceGroup.position.y = Math.sin(Date.now() * 0.005) * 0.03;
    rc.innerFaceGroup.rotation.y = Math.sin(Date.now() * 0.003) * 0.08;

    const isJetpack = this.activePowerups.get('jetpack')?.active;

    if (isJetpack) {
      // Superhero flying pose
      rc.bodyGroup.rotation.x = Math.PI * 0.35;
      rc.bodyGroup.position.y = 0;
      rc.leftThrustFlame.visible = true;
      rc.rightThrustFlame.visible = true;
      rc.leftThrustFlame.scale.set(1.4, 2.2 + Math.sin(Date.now() * 0.03) * 0.4, 1.4);
      rc.rightThrustFlame.scale.set(1.4, 2.2 + Math.sin(Date.now() * 0.03) * 0.4, 1.4);
      rc.leftArm.rotation.x = -Math.PI * 0.65;
      rc.rightArm.rotation.x = -Math.PI * 0.65;
      rc.leftLeg.rotation.x = 0.2;
      rc.rightLeg.rotation.x = 0.2;

      // Cape streams straight back towards camera
      this.animateCape(delta, 1.2, 0.4);
      return;
    }

    if (this.isHoverboardActive) {
      // Surfing stance on hoverboard
      rc.bodyGroup.rotation.x = 0.06;
      rc.bodyGroup.position.y = 0.22;
      rc.leftThrustFlame.visible = false;
      rc.rightThrustFlame.visible = false;
      rc.leftLeg.rotation.set(0.2, 0.45, 0);
      rc.rightLeg.rotation.set(-0.2, -0.45, 0);
      rc.leftArm.rotation.set(0.4, 0, -0.6);
      rc.rightArm.rotation.set(-0.4, 0, 0.6);
      rc.hoverboardGroup.position.y = 0.12 + Math.sin(Date.now() * 0.008) * 0.05;

      this.animateCape(delta, 0.65, 0.25);
      return;
    }

    if (this.isSliding) {
      // Slide under barriers
      rc.bodyGroup.rotation.x = -0.65;
      rc.bodyGroup.position.y = -0.38;
      rc.leftLeg.rotation.x = -1.45;
      rc.rightLeg.rotation.x = -1.25;
      rc.leftArm.rotation.x = 0.85;
      rc.rightArm.rotation.x = 0.85;
      rc.leftThrustFlame.visible = true;
      rc.rightThrustFlame.visible = true;
      rc.leftThrustFlame.scale.set(0.9, 1.1, 0.9);
      rc.rightThrustFlame.scale.set(0.9, 1.1, 0.9);

      this.animateCape(delta, -0.35, 0.15);
      return;
    }

    if (this.isJumping) {
      // Leap with rocket thrusters
      rc.bodyGroup.rotation.x = 0.15;
      rc.bodyGroup.position.y = 0;
      rc.leftLeg.rotation.x = 0.65;
      rc.rightLeg.rotation.x = 0.45;
      rc.leftArm.rotation.x = -1.25;
      rc.rightArm.rotation.x = -1.25;
      rc.leftThrustFlame.visible = true;
      rc.rightThrustFlame.visible = true;
      rc.leftThrustFlame.scale.set(1.1, 1.6 + Math.sin(Date.now() * 0.05) * 0.3, 1.1);
      rc.rightThrustFlame.scale.set(1.1, 1.6 + Math.sin(Date.now() * 0.05) * 0.3, 1.1);

      this.animateCape(delta, 0.85, 0.35);
      return;
    }

    // Normal running animation cycle
    rc.bodyGroup.rotation.x = 0.14;
    rc.leftThrustFlame.visible = false;
    rc.rightThrustFlame.visible = false;

    this.runAnimTime += delta * (this.currentSpeed * 0.75);
    const runCycle = Math.sin(this.runAnimTime);
    const runCycleCos = Math.cos(this.runAnimTime);

    // Athletic leg swing
    rc.leftLeg.rotation.x = runCycle * 0.92;
    rc.rightLeg.rotation.x = -runCycle * 0.92;

    // Natural arm counter-swing
    rc.leftArm.rotation.x = -runCycle * 0.88;
    rc.rightArm.rotation.x = runCycle * 0.88;

    // Torso running bounce & head momentum
    rc.bodyGroup.position.y = Math.abs(runCycleCos) * 0.14;
    rc.headGroup.position.y = 2.1 + Math.sin(this.runAnimTime * 2) * 0.03;

    // Cape flutter in running wind
    this.animateCape(delta, 0.55, 0.3);
  }

  private animateCape(delta: number, baseAngle: number, flutterIntensity: number) {
    const time = Date.now() * 0.012;
    const segments = this.robotComponents.capeSegments;

    segments.forEach((seg, idx) => {
      const wave = Math.sin(time + idx * 0.9) * flutterIntensity;
      const angle = baseAngle + wave * (1 + idx * 0.3);
      seg.parent!.rotation.x = angle;
      seg.parent!.rotation.z = Math.cos(time + idx * 0.7) * (flutterIntensity * 0.25);
    });
  }

  private updateIdleAnimation(delta: number) {
    const rc = this.robotComponents;
    rc.group.position.set(0, 0, 0);
    // Face player in menu with cute friendly rotation
    rc.group.rotation.set(0, Math.sin(Date.now() * 0.0015) * 0.35 + 0.15, 0);

    rc.bodyGroup.position.y = Math.sin(Date.now() * 0.003) * 0.08;
    rc.bodyGroup.rotation.x = 0;
    rc.headGroup.rotation.y = Math.sin(Date.now() * 0.002) * 0.2;
    rc.innerFaceGroup.position.y = Math.sin(Date.now() * 0.005) * 0.03;
    
    // Waving right arm
    rc.rightArm.rotation.x = -0.4;
    rc.rightArm.rotation.z = -0.6 + Math.sin(Date.now() * 0.006) * 0.3;
    rc.leftArm.rotation.set(Math.sin(Date.now() * 0.003) * 0.15, 0, 0);
    rc.leftLeg.rotation.set(0, 0, 0);
    rc.rightLeg.rotation.set(0, 0, 0);
    rc.leftThrustFlame.visible = false;
    rc.rightThrustFlame.visible = false;

    // Gentle cape sway in menu breeze
    this.animateCape(delta, 0.15, 0.08);

    // Smooth idle camera positioning
    const targetCamX = Math.sin(Date.now() * 0.0006) * 0.5;
    const targetCamY = 1.7;
    const targetCamZ = 4.2;

    this.camera.position.x += (targetCamX - this.camera.position.x) * (1 - Math.exp(-4 * delta));
    this.camera.position.y += (targetCamY - this.camera.position.y) * (1 - Math.exp(-4 * delta));
    this.camera.position.z += (targetCamZ - this.camera.position.z) * (1 - Math.exp(-4 * delta));
    this.camera.lookAt(0, 1.25, 0);
  }

  private updateCamera(delta: number) {
    const targetCamX = this.playerPos.x * 0.45;
    const targetCamY = Math.max(3.3, this.playerPos.y + 3.3);
    const targetCamZ = this.playerPos.z + 5.8;

    this.camera.position.x += (targetCamX - this.camera.position.x) * (1 - Math.exp(-14 * delta));
    this.camera.position.y += (targetCamY - this.camera.position.y) * (1 - Math.exp(-12 * delta));
    this.camera.position.z += (targetCamZ - this.camera.position.z) * (1 - Math.exp(-18 * delta));

    this.camera.lookAt(this.playerPos.x * 0.5, this.playerPos.y + 1.45, this.playerPos.z - 11);

    this.dirLight.position.set(this.playerPos.x + 12, 22, this.playerPos.z + 8);
    this.dirLight.target.position.set(this.playerPos.x, 0, this.playerPos.z - 4);
    this.dirLight.target.updateMatrixWorld();
  }

  private notifyCallbacks(force: boolean = false) {
    const isMultiplier = this.activePowerups.get('multiplier')?.active;
    const mult = this.baseMultiplier * (isMultiplier ? 2 : 1);
    this.callbacks.onScoreUpdate(this.score, Math.floor(this.distance), this.coinsThisRun, mult);

    const activeList = Array.from(this.activePowerups.values()).filter((p) => p.active);
    this.callbacks.onPowerupUpdate(activeList);
    this.callbacks.onHoverboardUpdate(this.isHoverboardActive, this.hoverboardTimer);
  }

  public revive() {
    this.isRunning = true;
    this.playerVelocityY = 0;
    this.isJumping = false;
    this.isSliding = false;
    this.triggerInvulnerability(2.5);
    soundManager.startMusic();
  }

  public dispose() {
    this.stopRun();
    if (this.renderer && this.renderer.domElement && this.renderer.domElement.parentElement) {
      this.renderer.domElement.parentElement.removeChild(this.renderer.domElement);
      this.renderer.dispose();
    }
  }
}
