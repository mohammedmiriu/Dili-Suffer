import * as THREE from 'three';
import { GAME_CONSTANTS } from './constants';
import { ObstacleType, PowerupType } from '../types/game';

// ==========================================
// 1. PRE-ALLOCATED SHARED MATERIALS & GEOMETRIES
// (Shared across all chunks to eliminate GC lag & maximize FPS)
// ==========================================

// --- Track & Subway Materials ---
const groundMat = new THREE.MeshStandardMaterial({
  color: 0x080c18,
  roughness: 0.85,
  metalness: 0.2,
});

const railMat = new THREE.MeshStandardMaterial({
  color: 0x94a3b8,
  metalness: 0.92,
  roughness: 0.15,
});

const tieMat = new THREE.MeshStandardMaterial({
  color: 0x1e293b,
  metalness: 0.3,
  roughness: 0.8,
});

const borderGlowMat = new THREE.MeshBasicMaterial({ color: 0x00f5ff });
const wallMat = new THREE.MeshStandardMaterial({ color: 0x0c1322, metalness: 0.5, roughness: 0.65 });
const cyanStripeMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
const blueStripeMat = new THREE.MeshBasicMaterial({ color: 0x2563eb });
const archMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.3 });

// --- Background City & Skyscraper Materials ---
const buildingDarkMat = new THREE.MeshStandardMaterial({
  color: 0x070b16,
  metalness: 0.6,
  roughness: 0.4,
});

const buildingSteelMat = new THREE.MeshStandardMaterial({
  color: 0x0f172a,
  metalness: 0.8,
  roughness: 0.25,
});

const buildingNavyMat = new THREE.MeshStandardMaterial({
  color: 0x0a1329,
  metalness: 0.5,
  roughness: 0.5,
});

const windowCyanMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
const windowBlueMat = new THREE.MeshBasicMaterial({ color: 0x60a5fa });
const windowAmberMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
const windowPinkMat = new THREE.MeshBasicMaterial({ color: 0xf472b6 });
const neonCyanMat = new THREE.MeshBasicMaterial({ color: 0x00f5ff });
const neonBlueMat = new THREE.MeshBasicMaterial({ color: 0x3b82f6 });
const neonPurpleMat = new THREE.MeshBasicMaterial({ color: 0xa855f7 });
const neonAmberMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
const beaconRedMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
const beaconWhiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

const billboardDlicomMat = new THREE.MeshBasicMaterial({
  color: 0x0284c7,
  side: THREE.DoubleSide,
  transparent: true,
  opacity: 0.92,
});

const searchlightBeamMat = new THREE.MeshBasicMaterial({
  color: 0x38bdf8,
  transparent: true,
  opacity: 0.12,
  side: THREE.DoubleSide,
  depthWrite: false,
});

const skyCarLightCyanMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
const skyCarLightRedMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
const skyCarBodyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.8, roughness: 0.2 });

// --- DLICOM Gold Coin Materials & Geometries ---
const coinDiscGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.08, 18);
coinDiscGeo.rotateX(Math.PI / 2);

const coinRimGeo = new THREE.TorusGeometry(0.36, 0.035, 8, 16);
const coinDGeo = new THREE.BoxGeometry(0.06, 0.22, 0.09);
const coinDCurveGeo = new THREE.TorusGeometry(0.08, 0.025, 8, 12, Math.PI);
coinDCurveGeo.rotateZ(-Math.PI / 2);

const coinMat = new THREE.MeshStandardMaterial({
  color: 0xfbbf24,
  emissive: 0xd97706,
  emissiveIntensity: 0.55,
  metalness: 0.85,
  roughness: 0.15,
});

const coinRimMat = new THREE.MeshStandardMaterial({
  color: 0xfef08a,
  metalness: 0.95,
  roughness: 0.1,
});

const coinDMat = new THREE.MeshBasicMaterial({
  color: 0xffffff,
});

// --- Obstacle Geometries & Materials ---
const barrierFrameMat = new THREE.MeshStandardMaterial({
  color: 0xef4444,
  metalness: 0.5,
  roughness: 0.35,
});

const barrierStripeMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
const warnLightMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });

const trainBodyDarkMat = new THREE.MeshStandardMaterial({
  color: 0x111827,
  metalness: 0.75,
  roughness: 0.25,
});

const trainBodyBlueMat = new THREE.MeshStandardMaterial({
  color: 0x0284c7,
  metalness: 0.65,
  roughness: 0.25,
});

const trainStripeCyanMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
const trainRoofMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, metalness: 0.5, roughness: 0.6 });
const trainWindowMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.88 });
const trainLightMat = new THREE.MeshBasicMaterial({ color: 0xffedd5 });

const trainBeamConeGeo = new THREE.ConeGeometry(1.8, 14, 14);
trainBeamConeGeo.rotateX(-Math.PI / 2);
const trainBeamMat = new THREE.MeshBasicMaterial({
  color: 0xffedd5,
  transparent: true,
  opacity: 0.2,
  depthWrite: false,
});

const rampMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.7, roughness: 0.3 });

// --- Powerup Materials ---
const magnetMat = new THREE.MeshStandardMaterial({ color: 0xef4444, metalness: 0.7, roughness: 0.3 });
const jetpackMat = new THREE.MeshStandardMaterial({ color: 0x8b5cf6, metalness: 0.8, roughness: 0.2 });
const multiplierMat = new THREE.MeshStandardMaterial({ color: 0x10b981, metalness: 0.6, roughness: 0.2 });
const sneakersMat = new THREE.MeshStandardMaterial({ color: 0x3b82f6, metalness: 0.5, roughness: 0.3 });
const shieldMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, metalness: 0.4, roughness: 0.2 });
const powerupAuraMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

// Reusable primitives
const lowPostGeo = new THREE.CylinderGeometry(0.08, 0.08, 1.1, 8);
const lowBarGeo = new THREE.BoxGeometry(2.1, 0.45, 0.18);
const lowStripeGeo = new THREE.BoxGeometry(1.9, 0.25, 0.2);
const warnLightGeo = new THREE.SphereGeometry(0.12, 8, 8);

const highPostGeo = new THREE.CylinderGeometry(0.1, 0.1, 3.2, 8);
const highTopBarGeo = new THREE.BoxGeometry(2.3, 1.3, 0.35);
const highSignGeo = new THREE.PlaneGeometry(1.8, 0.6);

const trainLengthConst = 26;
const trainWidthConst = 2.35;
const trainHeightConst = GAME_CONSTANTS.TRAIN_HEIGHT;
const trainBodyGeo = new THREE.BoxGeometry(trainWidthConst, trainHeightConst, trainLengthConst);
const trainRoofGeo = new THREE.BoxGeometry(trainWidthConst * 0.94, 0.15, trainLengthConst * 0.98);
const trainRidgeGeo = new THREE.BoxGeometry(0.8, 0.06, trainLengthConst * 0.96);
const trainStripeGeo = new THREE.BoxGeometry(trainWidthConst + 0.06, 0.45, trainLengthConst);
const trainWinGeo = new THREE.BoxGeometry(trainWidthConst + 0.08, 0.55, 1.8);
const trainHeadlightGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.1, 12);
trainHeadlightGeo.rotateX(Math.PI / 2);

export interface ObstacleEntity {
  id: string;
  type: ObstacleType;
  lane: number;
  position: THREE.Vector3;
  mesh: THREE.Group;
  boundingBox: THREE.Box3;
  isMovingTrain?: boolean;
  trainSpeed?: number;
  hasRamp?: boolean;
  passed?: boolean;
  length?: number;
  height?: number;
}

export interface CollectibleEntity {
  id: string;
  type: 'coin' | PowerupType;
  lane: number;
  position: THREE.Vector3;
  mesh: THREE.Group;
  collected: boolean;
  isHighAltitude?: boolean;
}

interface SkySearchlight {
  mesh: THREE.Mesh;
  baseRotationZ: number;
  baseRotationX: number;
  speed: number;
  offset: number;
}

interface SkyDrone {
  mesh: THREE.Group;
  startX: number;
  endX: number;
  currentX: number;
  speed: number;
  y: number;
  z: number;
}

export class WorldManager {
  public scene: THREE.Scene;
  public trackChunks: THREE.Group[] = [];
  public obstacles: ObstacleEntity[] = [];
  public collectibles: CollectibleEntity[] = [];
  private searchlights: SkySearchlight[] = [];
  private skyDrones: SkyDrone[] = [];
  private nextObstacleZ: number = -35;
  private idCounter: number = 0;
  private animTime: number = 0;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.initTrackChunks();
  }

  private initTrackChunks() {
    for (let i = 0; i < 4; i++) {
      const chunk = this.createTrackChunk(-i * GAME_CONSTANTS.TRACK_CHUNK_LENGTH);
      this.trackChunks.push(chunk);
      this.scene.add(chunk);
    }
  }

  private createTrackChunk(zPos: number): THREE.Group {
    const chunk = new THREE.Group();
    chunk.position.z = zPos;

    const length = GAME_CONSTANTS.TRACK_CHUNK_LENGTH;

    // 1. Ground Subway Platform
    const groundGeo = new THREE.PlaneGeometry(32, length);
    groundGeo.rotateX(-Math.PI / 2);
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.receiveShadow = true;
    chunk.add(ground);

    // 2. Track rails & cross-ties
    const railGeo = new THREE.BoxGeometry(0.12, 0.16, length);
    const tieGeo = new THREE.BoxGeometry(2.3, 0.1, 0.42);

    GAME_CONSTANTS.LANES.forEach((laneX) => {
      // Left rail
      const leftRail = new THREE.Mesh(railGeo, railMat);
      leftRail.position.set(laneX - 0.82, 0.08, 0);
      chunk.add(leftRail);

      // Right rail
      const rightRail = new THREE.Mesh(railGeo, railMat);
      rightRail.position.set(laneX + 0.82, 0.08, 0);
      chunk.add(rightRail);

      // Ties every 3.2 meters
      for (let z = -length / 2; z < length / 2; z += 3.2) {
        const tie = new THREE.Mesh(tieGeo, tieMat);
        tie.position.set(laneX, 0.04, z);
        chunk.add(tie);
      }
    });

    // 3. Neon Track Boundary Rails
    const borderGeo = new THREE.BoxGeometry(0.25, 0.35, length);
    const leftBorder = new THREE.Mesh(borderGeo, borderGlowMat);
    leftBorder.position.set(-6.2, 0.18, 0);
    chunk.add(leftBorder);

    const rightBorder = new THREE.Mesh(borderGeo, borderGlowMat);
    rightBorder.position.set(6.2, 0.18, 0);
    chunk.add(rightBorder);

    // 4. Side Subway Tunnel Walls
    const wallGeo = new THREE.BoxGeometry(1.6, 9, length);
    const leftWall = new THREE.Mesh(wallGeo, wallMat);
    leftWall.position.set(-8.5, 4.5, 0);
    chunk.add(leftWall);

    const rightWall = new THREE.Mesh(wallGeo, wallMat);
    rightWall.position.set(8.5, 4.5, 0);
    chunk.add(rightWall);

    // 5. Neon Wall Strips (Cyan & Blue)
    const wallStripeGeo = new THREE.BoxGeometry(0.12, 0.25, length);
    const leftStripe = new THREE.Mesh(wallStripeGeo, cyanStripeMat);
    leftStripe.position.set(-7.65, 3.2, 0);
    chunk.add(leftStripe);

    const rightStripe = new THREE.Mesh(wallStripeGeo, blueStripeMat);
    rightStripe.position.set(7.65, 3.2, 0);
    chunk.add(rightStripe);

    // 6. Overhead Gantry Signs
    const archTopGeo = new THREE.BoxGeometry(17, 0.75, 0.75);
    const archTop = new THREE.Mesh(archTopGeo, archMat);
    archTop.position.set(0, 7.8, 0);
    chunk.add(archTop);

    const signGeo = new THREE.PlaneGeometry(6.5, 1.6);
    const sign = new THREE.Mesh(signGeo, billboardDlicomMat);
    sign.position.set(0, 7.0, 0.45);
    chunk.add(sign);

    // 7. EXPANDED CYBERPUNK BACKGROUND CITY & SKYLINE BUILDINGS
    this.addCyberpunkCitySkyline(chunk, length);

    return chunk;
  }

  /**
   * Generates a stunning, multi-tiered futuristic metropolis skyline:
   * - Near Trackside Tech Hubs & Stations
   * - Midground Cyber Skyscraper Towers with illuminated matrices & neon ledges
   * - Distant Megastructures & Needle Spires with aviation warning lights
   * - Sweeping Sky Searchlights & Flying Sky Drones
   */
  private addCyberpunkCitySkyline(chunk: THREE.Group, length: number) {
    const buildingMaterials = [buildingDarkMat, buildingSteelMat, buildingNavyMat];
    const windowMaterials = [windowCyanMat, windowBlueMat, windowAmberMat, windowPinkMat];
    const neonMaterials = [neonCyanMat, neonBlueMat, neonPurpleMat, neonAmberMat];

    // Left and Right City Corridors
    const sides = [-1, 1];

    sides.forEach((side) => {
      // --- LAYER 1: NEAR URBAN HUBS & TOWERS (X = 14 to 35) ---
      for (let i = 0; i < 4; i++) {
        const zOffset = -length / 2 + (i / 4) * length + 12;
        const bWidth = 14 + (i % 3) * 4;
        const bDepth = 16 + (i % 2) * 6;
        const bHeight = 35 + (i * 11) % 40;

        const posX = side * (20 + (i % 2) * 8);
        const bMat = buildingMaterials[i % buildingMaterials.length];

        // Building Body
        const bGeo = new THREE.BoxGeometry(bWidth, bHeight, bDepth);
        const building = new THREE.Mesh(bGeo, bMat);
        building.position.set(posX, bHeight / 2, zOffset);
        chunk.add(building);

        // Neon Accent Horizontal Ledges
        const ledgeGeo = new THREE.BoxGeometry(bWidth + 0.3, 0.35, bDepth + 0.3);
        const ledgeMat = neonMaterials[(i + (side === 1 ? 1 : 0)) % neonMaterials.length];
        const ledge = new THREE.Mesh(ledgeGeo, ledgeMat);
        ledge.position.set(posX, bHeight * 0.72, zOffset);
        chunk.add(ledge);

        // Multi-level Illuminated Windows on track-facing side
        const numWindowRows = 3;
        for (let r = 0; r < numWindowRows; r++) {
          const winW = bWidth * 0.7;
          const winH = 2.2;
          const winGeo = new THREE.PlaneGeometry(winW, winH);
          const winMat = windowMaterials[(i + r) % windowMaterials.length];
          const winMesh = new THREE.Mesh(winGeo, winMat);
          winMesh.position.set(
            posX - side * (bWidth / 2 + 0.15),
            bHeight * 0.3 + r * 6,
            zOffset
          );
          winMesh.rotation.y = side === 1 ? -Math.PI / 2 : Math.PI / 2;
          chunk.add(winMesh);
        }

        // Rooftop HVAC / Helipad / Antenna
        if (i % 2 === 0) {
          const antennaGeo = new THREE.CylinderGeometry(0.15, 0.15, 8, 6);
          const antenna = new THREE.Mesh(antennaGeo, archMat);
          antenna.position.set(posX, bHeight + 4, zOffset);
          chunk.add(antenna);

          const beaconGeo = new THREE.SphereGeometry(0.35, 6, 6);
          const beacon = new THREE.Mesh(beaconGeo, beaconRedMat);
          beacon.position.set(posX, bHeight + 8, zOffset);
          chunk.add(beacon);
        }
      }

      // --- LAYER 2: MIDGROUND GRAND SKYSCRAPERS (X = 42 to 85) ---
      for (let j = 0; j < 3; j++) {
        const zOffset = -length / 2 + (j / 3) * length + 18;
        const bWidth = 24 + j * 6;
        const bDepth = 26 + j * 5;
        const bHeight = 70 + (j * 25) % 65; // Up to 120m tall!

        const posX = side * (52 + j * 12);
        const bMat = buildingMaterials[(j + 1) % buildingMaterials.length];

        // Main Skyscraper Core
        const bGeo = new THREE.BoxGeometry(bWidth, bHeight, bDepth);
        const skyscraper = new THREE.Mesh(bGeo, bMat);
        skyscraper.position.set(posX, bHeight / 2, zOffset);
        chunk.add(skyscraper);

        // Stepped Top Tier
        const topW = bWidth * 0.65;
        const topD = bDepth * 0.65;
        const topH = 18;
        const topGeo = new THREE.BoxGeometry(topW, topH, topD);
        const topMesh = new THREE.Mesh(topGeo, bMat);
        topMesh.position.set(posX, bHeight + topH / 2, zOffset);
        chunk.add(topMesh);

        // Tower Glowing Neon Vertical Strip
        const vStripeGeo = new THREE.BoxGeometry(0.4, bHeight + topH, 0.4);
        const vStripe = new THREE.Mesh(vStripeGeo, neonCyanMat);
        vStripe.position.set(posX - side * (bWidth / 2 + 0.2), (bHeight + topH) / 2, zOffset);
        chunk.add(vStripe);

        // Glowing Billboard Screen on Facade
        const billboardGeo = new THREE.PlaneGeometry(bWidth * 0.75, 12);
        const billboard = new THREE.Mesh(billboardGeo, billboardDlicomMat);
        billboard.position.set(posX - side * (bWidth / 2 + 0.2), bHeight * 0.65, zOffset);
        billboard.rotation.y = side === 1 ? -Math.PI / 2 : Math.PI / 2;
        chunk.add(billboard);

        // Tall Needle Spire with Pulsing Beacon
        const spireGeo = new THREE.CylinderGeometry(0.25, 0.6, 22, 6);
        const spire = new THREE.Mesh(spireGeo, archMat);
        spire.position.set(posX, bHeight + topH + 11, zOffset);
        chunk.add(spire);

        const spireTipGeo = new THREE.SphereGeometry(0.6, 6, 6);
        const spireTip = new THREE.Mesh(spireTipGeo, beaconRedMat);
        spireTip.position.set(posX, bHeight + topH + 22, zOffset);
        chunk.add(spireTip);
      }

      // --- LAYER 3: DISTANT MEGASTRUCTURE SILHOUETTES & PYRAMID TOWERS (X = 95 to 160) ---
      for (let k = 0; k < 2; k++) {
        const zOffset = -length / 2 + (k / 2) * length + 25;
        const bWidth = 45 + k * 12;
        const bDepth = 48 + k * 10;
        const bHeight = 130 + k * 45; // Up to 175m colossal height!

        const posX = side * (115 + k * 25);
        const bMat = buildingDarkMat;

        const megaGeo = new THREE.BoxGeometry(bWidth, bHeight, bDepth);
        const megaTower = new THREE.Mesh(megaGeo, bMat);
        megaTower.position.set(posX, bHeight / 2, zOffset);
        chunk.add(megaTower);

        // Glowing Matrix Windows Grid on Distant Megatower
        const gridGeo = new THREE.PlaneGeometry(bWidth * 0.8, bHeight * 0.5);
        const gridMesh = new THREE.Mesh(gridGeo, windowCyanMat);
        gridMesh.position.set(posX - side * (bWidth / 2 + 0.3), bHeight * 0.6, zOffset);
        gridMesh.rotation.y = side === 1 ? -Math.PI / 2 : Math.PI / 2;
        chunk.add(gridMesh);

        // Dual Colossal Spires on Megastructure Roof
        [-1, 1].forEach((spireOffset) => {
          const mSpireGeo = new THREE.CylinderGeometry(0.4, 0.8, 32, 6);
          const mSpire = new THREE.Mesh(mSpireGeo, archMat);
          mSpire.position.set(posX + spireOffset * 10, bHeight + 16, zOffset);
          chunk.add(mSpire);

          const tipGeo = new THREE.SphereGeometry(0.8, 6, 6);
          const tipMesh = new THREE.Mesh(tipGeo, beaconWhiteMat);
          tipMesh.position.set(posX + spireOffset * 10, bHeight + 32, zOffset);
          chunk.add(tipMesh);
        });
      }
    });

    // --- SKY SEARCHLIGHT BEAMS ---
    const beamGeo = new THREE.CylinderGeometry(0.6, 12, 140, 12, 1, true);
    beamGeo.translate(0, 70, 0);

    const leftSearchlight = new THREE.Mesh(beamGeo, searchlightBeamMat);
    leftSearchlight.position.set(-65, 5, 0);
    leftSearchlight.rotation.z = -0.35;
    chunk.add(leftSearchlight);

    const rightSearchlight = new THREE.Mesh(beamGeo, searchlightBeamMat);
    rightSearchlight.position.set(65, 5, -30);
    rightSearchlight.rotation.z = 0.35;
    chunk.add(rightSearchlight);

    this.searchlights.push({
      mesh: leftSearchlight,
      baseRotationZ: -0.35,
      baseRotationX: 0.1,
      speed: 0.8,
      offset: Math.random() * Math.PI,
    });

    this.searchlights.push({
      mesh: rightSearchlight,
      baseRotationZ: 0.35,
      baseRotationX: -0.15,
      speed: 0.65,
      offset: Math.random() * Math.PI,
    });

    // --- FLYING SKY-DRONES / AIR CARS IN THE CITY SKYLINE ---
    for (let d = 0; d < 2; d++) {
      const droneGroup = new THREE.Group();
      const droneBodyGeo = new THREE.BoxGeometry(4.5, 1.2, 8);
      const droneBody = new THREE.Mesh(droneBodyGeo, skyCarBodyMat);
      droneGroup.add(droneBody);

      // Front Headlights
      const fLightGeo = new THREE.SphereGeometry(0.4, 6, 6);
      const fLight1 = new THREE.Mesh(fLightGeo, skyCarLightCyanMat);
      fLight1.position.set(-1.4, 0, -4.1);
      droneGroup.add(fLight1);

      const fLight2 = new THREE.Mesh(fLightGeo, skyCarLightCyanMat);
      fLight2.position.set(1.4, 0, -4.1);
      droneGroup.add(fLight2);

      // Rear Taillights
      const rLightGeo = new THREE.SphereGeometry(0.4, 6, 6);
      const rLight1 = new THREE.Mesh(rLightGeo, skyCarLightRedMat);
      rLight1.position.set(-1.4, 0, 4.1);
      droneGroup.add(rLight1);

      const rLight2 = new THREE.Mesh(rLightGeo, skyCarLightRedMat);
      rLight2.position.set(1.4, 0, 4.1);
      droneGroup.add(rLight2);

      const droneSide = d === 0 ? -1 : 1;
      const droneY = 40 + Math.random() * 30;
      const droneZ = -length / 2 + d * (length / 2) + (Math.random() * 20 - 10);
      const startX = droneSide * 85;
      const endX = -droneSide * 85;

      droneGroup.position.set(startX, droneY, droneZ);
      droneGroup.rotation.y = droneSide === -1 ? Math.PI / 2 : -Math.PI / 2;
      chunk.add(droneGroup);

      this.skyDrones.push({
        mesh: droneGroup,
        startX,
        endX,
        currentX: startX,
        speed: (droneSide === -1 ? 1 : -1) * (18 + Math.random() * 12),
        y: droneY,
        z: droneZ,
      });
    }
  }

  // --- OBSTACLE FACTORY (Reusing cached geometries & materials) ---

  public createLowBarrier(lane: number, zPos: number): ObstacleEntity {
    const group = new THREE.Group();
    const laneX = GAME_CONSTANTS.LANES[lane + 1];
    group.position.set(laneX, 0, zPos);

    // Left & Right Stand Posts
    const leftPost = new THREE.Mesh(lowPostGeo, barrierFrameMat);
    leftPost.position.set(-0.9, 0.55, 0);
    leftPost.castShadow = true;
    group.add(leftPost);

    const rightPost = new THREE.Mesh(lowPostGeo, barrierFrameMat);
    rightPost.position.set(0.9, 0.55, 0);
    rightPost.castShadow = true;
    group.add(rightPost);

    // Crossbar
    const bar = new THREE.Mesh(lowBarGeo, barrierFrameMat);
    bar.position.set(0, 0.65, 0);
    bar.castShadow = true;
    group.add(bar);

    // Hazard Stripes
    const stripe = new THREE.Mesh(lowStripeGeo, barrierStripeMat);
    stripe.position.set(0, 0.65, 0);
    group.add(stripe);

    // Flashing Warning Beacon
    const warnLight = new THREE.Mesh(warnLightGeo, warnLightMat);
    warnLight.position.set(0, 1.0, 0);
    group.add(warnLight);

    this.scene.add(group);

    return {
      id: `low_barrier_${++this.idCounter}`,
      type: 'low_barrier',
      lane,
      position: group.position,
      mesh: group,
      boundingBox: new THREE.Box3().setFromObject(group),
      height: 1.1,
      length: 0.8,
    };
  }

  public createHighBarrier(lane: number, zPos: number): ObstacleEntity {
    const group = new THREE.Group();
    const laneX = GAME_CONSTANTS.LANES[lane + 1];
    group.position.set(laneX, 0, zPos);

    // High Arch Posts
    const leftPost = new THREE.Mesh(highPostGeo, barrierFrameMat);
    leftPost.position.set(-1.05, 1.6, 0);
    group.add(leftPost);

    const rightPost = new THREE.Mesh(highPostGeo, barrierFrameMat);
    rightPost.position.set(1.05, 1.6, 0);
    group.add(rightPost);

    // Overhead Heavy Beam (slide underneath!)
    const topBar = new THREE.Mesh(highTopBarGeo, barrierFrameMat);
    topBar.position.set(0, 2.3, 0);
    topBar.castShadow = true;
    group.add(topBar);

    // Neon "SLIDE" Warning Sign
    const sign = new THREE.Mesh(highSignGeo, barrierFrameMat);
    sign.position.set(0, 2.3, 0.2);
    group.add(sign);

    this.scene.add(group);

    return {
      id: `high_barrier_${++this.idCounter}`,
      type: 'high_barrier',
      lane,
      position: group.position,
      mesh: group,
      boundingBox: new THREE.Box3().setFromObject(group),
      height: 3.2,
      length: 0.8,
    };
  }

  /**
   * Creates Subway Trains with cab, windows, lights, and roof running deck
   */
  public createTrain(lane: number, zPos: number, isMoving: boolean = false, withRamp: boolean = false): ObstacleEntity {
    const group = new THREE.Group();
    const laneX = GAME_CONSTANTS.LANES[lane + 1];
    group.position.set(laneX, 0, zPos);

    // Train Body (Subway Car)
    const chosenMat = isMoving ? trainBodyBlueMat : trainBodyDarkMat;
    const body = new THREE.Mesh(trainBodyGeo, chosenMat);
    body.position.y = trainHeightConst / 2;
    body.castShadow = true;
    body.receiveShadow = true;
    group.add(body);

    // Roof Platform Walkway (Where player runs)
    const roof = new THREE.Mesh(trainRoofGeo, trainRoofMat);
    roof.position.y = trainHeightConst + 0.08;
    roof.receiveShadow = true;
    group.add(roof);

    // Roof Center Grip Ridge
    const ridge = new THREE.Mesh(trainRidgeGeo, tieMat);
    ridge.position.y = trainHeightConst + 0.18;
    group.add(ridge);

    // Side Neon Stripe
    const stripe = new THREE.Mesh(trainStripeGeo, trainStripeCyanMat);
    stripe.position.y = 1.35;
    group.add(stripe);

    // Side Passenger Windows along both sides
    for (let wz = -trainLengthConst / 2 + 3; wz < trainLengthConst / 2 - 3; wz += 3.4) {
      const win = new THREE.Mesh(trainWinGeo, trainWindowMat);
      win.position.set(0, 1.95, wz);
      group.add(win);
    }

    // Front Headlights
    const leftLight = new THREE.Mesh(trainHeadlightGeo, trainLightMat);
    leftLight.position.set(-0.72, 0.9, trainLengthConst / 2 + 0.05);
    group.add(leftLight);

    const rightLight = new THREE.Mesh(trainHeadlightGeo, trainLightMat);
    rightLight.position.set(0.72, 0.9, trainLengthConst / 2 + 0.05);
    group.add(rightLight);

    // Front Headlight Light Beam Cone
    const beam = new THREE.Mesh(trainBeamConeGeo, trainBeamMat);
    beam.position.set(0, 0.9, trainLengthConst / 2 + 7);
    group.add(beam);

    // Front Slanted Launch Ramp (for running up onto train roof!)
    if (withRamp) {
      const rampW = trainWidthConst * 0.95;
      const rampL = 4.8;
      const rampH = trainHeightConst;

      const rampBox = new THREE.Mesh(
        new THREE.BoxGeometry(rampW, 0.22, rampL),
        rampMat
      );
      rampBox.position.set(0, rampH / 2, trainLengthConst / 2 + rampL / 2 - 0.2);
      rampBox.rotation.x = -Math.atan2(rampH, rampL);
      group.add(rampBox);

      // Launch Arrow on ramp
      const arrowGeo = new THREE.BoxGeometry(rampW * 0.7, 0.24, 0.8);
      const arrow = new THREE.Mesh(arrowGeo, barrierStripeMat);
      arrow.position.set(0, rampH / 2 + 0.05, trainLengthConst / 2 + rampL / 2 - 0.2);
      arrow.rotation.x = rampBox.rotation.x;
      group.add(arrow);
    }

    this.scene.add(group);

    return {
      id: `train_${++this.idCounter}`,
      type: withRamp ? 'train_with_ramp' : (isMoving ? 'train_moving' : 'train_stopped'),
      lane,
      position: group.position,
      mesh: group,
      boundingBox: new THREE.Box3().setFromObject(group),
      isMovingTrain: isMoving,
      trainSpeed: isMoving ? 19 : 0,
      hasRamp: withRamp,
      length: trainLengthConst,
      height: trainHeightConst,
    };
  }

  // --- COLLECTIBLE FACTORY (DLICOM GOLD COINS) ---

  public createCoin(lane: number, yPos: number, zPos: number): CollectibleEntity {
    const group = new THREE.Group();
    const laneX = GAME_CONSTANTS.LANES[lane + 1];
    group.position.set(laneX, yPos, zPos);

    // Main Gold Coin Disc
    const coinMesh = new THREE.Mesh(coinDiscGeo, coinMat);
    coinMesh.castShadow = true;
    group.add(coinMesh);

    // Raised Gold Rim Ring
    const coinRim = new THREE.Mesh(coinRimGeo, coinRimMat);
    group.add(coinRim);

    // Embossed "D" in Center of Coin
    const dFront = new THREE.Mesh(coinDGeo, coinDMat);
    dFront.position.set(-0.04, 0, 0);
    group.add(dFront);

    const dCurve = new THREE.Mesh(coinDCurveGeo, coinDMat);
    dCurve.position.set(0.04, 0, 0);
    group.add(dCurve);

    this.scene.add(group);

    return {
      id: `coin_${++this.idCounter}`,
      type: 'coin',
      lane,
      position: group.position,
      mesh: group,
      collected: false,
      isHighAltitude: yPos > 4,
    };
  }

  public createPowerup(type: PowerupType, lane: number, yPos: number, zPos: number): CollectibleEntity {
    const group = new THREE.Group();
    const laneX = GAME_CONSTANTS.LANES[lane + 1];
    group.position.set(laneX, yPos, zPos);

    // Glowing aura ring
    const auraGeo = new THREE.TorusGeometry(0.75, 0.05, 8, 16);
    const aura = new THREE.Mesh(auraGeo, powerupAuraMat);
    group.add(aura);

    if (type === 'magnet') {
      const magnetGeo = new THREE.TorusGeometry(0.45, 0.15, 8, 16, Math.PI);
      magnetGeo.rotateZ(Math.PI);
      const magnetMesh = new THREE.Mesh(magnetGeo, magnetMat);
      group.add(magnetMesh);
    } else if (type === 'jetpack') {
      const jetGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.9, 12);
      const jet1 = new THREE.Mesh(jetGeo, jetpackMat);
      jet1.position.x = -0.22;
      group.add(jet1);
      const jet2 = new THREE.Mesh(jetGeo, jetpackMat);
      jet2.position.x = 0.22;
      group.add(jet2);
    } else if (type === 'multiplier') {
      const starGeo = new THREE.OctahedronGeometry(0.5, 0);
      const starMesh = new THREE.Mesh(starGeo, multiplierMat);
      group.add(starMesh);
    } else if (type === 'super_sneakers') {
      const shoeGeo = new THREE.BoxGeometry(0.4, 0.45, 0.7);
      const shoeMesh = new THREE.Mesh(shoeGeo, sneakersMat);
      group.add(shoeMesh);
    } else if (type === 'shield') {
      const shieldMeshGeo = new THREE.IcosahedronGeometry(0.5, 0);
      const sMesh = new THREE.Mesh(shieldMeshGeo, shieldMat);
      group.add(sMesh);
    }

    this.scene.add(group);

    return {
      id: `powerup_${type}_${++this.idCounter}`,
      type,
      lane,
      position: group.position,
      mesh: group,
      collected: false,
    };
  }

  // --- SPAWNING PATTERNS & UPDATES ---

  public updateWorld(playerZ: number, delta: number) {
    this.animTime += delta;

    // 1. Seamlessly Recycle Track Chunks & Background Skyline
    const chunkLength = GAME_CONSTANTS.TRACK_CHUNK_LENGTH;
    this.trackChunks.forEach((chunk) => {
      if (chunk.position.z > playerZ + chunkLength) {
        chunk.position.z -= 4 * chunkLength;
      }
    });

    // 2. Animate Sky Searchlights & Sky Drones
    this.searchlights.forEach((sl) => {
      sl.mesh.rotation.z = sl.baseRotationZ + Math.sin(this.animTime * sl.speed + sl.offset) * 0.35;
      sl.mesh.rotation.x = sl.baseRotationX + Math.cos(this.animTime * sl.speed * 0.8 + sl.offset) * 0.2;
    });

    this.skyDrones.forEach((drone) => {
      drone.currentX += drone.speed * delta;
      if (drone.speed > 0 && drone.currentX > drone.endX) {
        drone.currentX = drone.startX;
      } else if (drone.speed < 0 && drone.currentX < drone.endX) {
        drone.currentX = drone.startX;
      }
      drone.mesh.position.x = drone.currentX;
    });

    // 3. Move Moving Trains towards player
    this.obstacles.forEach((obs) => {
      if (obs.isMovingTrain && obs.trainSpeed) {
        obs.mesh.position.z += obs.trainSpeed * delta;
        obs.position.z = obs.mesh.position.z;
        obs.boundingBox.setFromObject(obs.mesh);
      }
    });

    // 4. Rotate Collectibles (DLICOM Coins & Powerups)
    this.collectibles.forEach((item) => {
      if (!item.collected) {
        item.mesh.rotation.y += 3.8 * delta;
        item.mesh.rotation.z = Math.sin(item.mesh.rotation.y * 2) * 0.15;
      }
    });

    // 5. Clean up distant obstacles & collectibles
    this.cleanupOldObjects(playerZ);

    // 6. Spawn new obstacles & collectibles ahead
    while (this.nextObstacleZ > playerZ - GAME_CONSTANTS.RENDER_DISTANCE) {
      this.spawnProceduralSegment(this.nextObstacleZ);
      const interval = GAME_CONSTANTS.SPAWN_MIN_INTERVAL + Math.random() * (GAME_CONSTANTS.SPAWN_MAX_INTERVAL - GAME_CONSTANTS.SPAWN_MIN_INTERVAL);
      this.nextObstacleZ -= interval;
    }
  }

  private spawnProceduralSegment(z: number) {
    const patternType = Math.floor(Math.random() * 7);
    const lanes = [-1, 0, 1];
    const availableLanes = [...lanes];
    const safeLane = availableLanes.splice(Math.floor(Math.random() * availableLanes.length), 1)[0];

    if (patternType === 0) {
      // Low Barrier + Coin jump arc
      const obsLane = availableLanes[Math.floor(Math.random() * availableLanes.length)];
      this.obstacles.push(this.createLowBarrier(obsLane, z));
      this.spawnCoinArc(safeLane, z - 8, z + 8);
    } else if (patternType === 1) {
      // High Barrier (Slide under) + Coin line
      const obsLane = availableLanes[Math.floor(Math.random() * availableLanes.length)];
      this.obstacles.push(this.createHighBarrier(obsLane, z));
      this.spawnCoinLine(safeLane, 0.8, z - 10, z + 5);
    } else if (patternType === 2) {
      // Stationary Train with Ramp + Coins on top of roof
      const trainLane = Math.random() > 0.5 ? -1 : 1;
      this.obstacles.push(this.createTrain(trainLane, z - 10, false, true));
      for (let cz = z - 20; cz <= z - 2; cz += 3.2) {
        this.collectibles.push(this.createCoin(trainLane, GAME_CONSTANTS.TRAIN_HEIGHT + 0.8, cz));
      }
    } else if (patternType === 3) {
      // Moving Oncoming Maglev Train
      const trainLane = lanes[Math.floor(Math.random() * lanes.length)];
      this.obstacles.push(this.createTrain(trainLane, z - 22, true, false));
      const otherLane = trainLane === 0 ? (Math.random() > 0.5 ? -1 : 1) : 0;
      this.spawnCoinLine(otherLane, 0.8, z - 15, z + 5);
    } else if (patternType === 4) {
      // Two Barriers with safe corridor + powerup
      const lane1 = availableLanes[0];
      const lane2 = availableLanes[1];
      this.obstacles.push(this.createLowBarrier(lane1, z));
      this.obstacles.push(this.createHighBarrier(lane2, z));
      this.spawnRandomPowerup(safeLane, z);
    } else if (patternType === 5) {
      // Double Train squeeze (Train on Left and Right)
      this.obstacles.push(this.createTrain(-1, z - 12, false, false));
      this.obstacles.push(this.createTrain(1, z - 12, true, false));
      this.spawnCoinLine(0, 0.8, z - 22, z - 2);
    } else {
      // Coin Trail with Jumps / Jetpack highway
      this.spawnCoinArc(safeLane, z - 12, z + 12);
      if (Math.random() < 0.35) {
        this.spawnRandomPowerup(safeLane, z - 15);
      }
    }

    if (Math.random() < 0.25) {
      this.spawnHighSkyCoins(z);
    }
  }

  private spawnCoinLine(lane: number, y: number, startZ: number, endZ: number) {
    for (let cz = endZ; cz >= startZ; cz -= 3.2) {
      this.collectibles.push(this.createCoin(lane, y, cz));
    }
  }

  private spawnCoinArc(lane: number, startZ: number, endZ: number) {
    const totalCoins = 6;
    for (let i = 0; i <= totalCoins; i++) {
      const t = i / totalCoins;
      const cz = endZ - t * (endZ - startZ);
      const y = 0.8 + Math.sin(t * Math.PI) * 2.6;
      this.collectibles.push(this.createCoin(lane, y, cz));
    }
  }

  private spawnHighSkyCoins(z: number) {
    for (let cz = z; cz >= z - 40; cz -= 3.2) {
      this.collectibles.push(this.createCoin(0, GAME_CONSTANTS.JETPACK_HEIGHT, cz));
    }
  }

  private spawnRandomPowerup(lane: number, z: number) {
    const powerups: PowerupType[] = ['magnet', 'jetpack', 'multiplier', 'super_sneakers', 'shield'];
    const pType = powerups[Math.floor(Math.random() * powerups.length)];
    this.collectibles.push(this.createPowerup(pType, lane, 1.2, z));
  }

  private cleanupOldObjects(playerZ: number) {
    this.obstacles = this.obstacles.filter((obs) => {
      if (obs.position.z > playerZ + 40) {
        this.scene.remove(obs.mesh);
        return false;
      }
      return true;
    });

    this.collectibles = this.collectibles.filter((item) => {
      if (item.position.z > playerZ + 20 || (item.collected && item.position.z > playerZ + 5)) {
        this.scene.remove(item.mesh);
        return false;
      }
      return true;
    });
  }

  public reset(playerZ: number = 0) {
    this.obstacles.forEach((obs) => this.scene.remove(obs.mesh));
    this.collectibles.forEach((item) => this.scene.remove(item.mesh));
    this.obstacles = [];
    this.collectibles = [];
    this.nextObstacleZ = playerZ - 35;
  }
}
