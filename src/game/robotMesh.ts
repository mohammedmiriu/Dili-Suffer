import * as THREE from 'three';
import { MascotSkin, HoverboardItem } from '../types/game';

export interface RobotMeshComponents {
  group: THREE.Group;
  bodyGroup: THREE.Group;
  headGroup: THREE.Group;
  innerFaceGroup: THREE.Group;
  glassHelmetMesh: THREE.Mesh;
  helmetGlowRing: THREE.Mesh;
  chestEmblemD: THREE.Mesh;
  capeGroup: THREE.Group;
  capeSegments: THREE.Mesh[];
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  leftThrustFlame: THREE.Mesh;
  rightThrustFlame: THREE.Mesh;
  hoverboardGroup: THREE.Group;
  hoverboardMesh: THREE.Mesh;
  shieldSphere: THREE.Mesh;
  magnetEffect: THREE.Group;
  materials: {
    primary: THREE.MeshStandardMaterial;
    secondary: THREE.MeshStandardMaterial;
    accent: THREE.MeshStandardMaterial;
    glow: THREE.MeshBasicMaterial;
    glass: THREE.MeshPhysicalMaterial;
    whiteD: THREE.MeshStandardMaterial;
    cape: THREE.MeshStandardMaterial;
    eyeWhite: THREE.MeshBasicMaterial;
    eyeDark: THREE.MeshBasicMaterial;
    mouth: THREE.MeshBasicMaterial;
    thrusterFlame: THREE.MeshBasicMaterial;
  };
}

/**
 * Creates the exact DLICOM mascot:
 * - Crystal clear glass bubble astronaut dome with neon glow ring
 * - Floating inner blue speech-bubble mascot head with chevron (< >) eyes & cute smile
 * - Blue superhero hoodie with kangaroo pouch & bold white "D" emblem on chest
 * - Flowing royal blue superhero cape that flutters in the wind
 * - Articulated athletic limbs with thumbs-up robotic hands
 */
export function createDLICOMRobot(skin: MascotSkin, hoverboard: HoverboardItem): RobotMeshComponents {
  const group = new THREE.Group();
  group.name = 'DLICOM_MASCOT_ROBOT';

  // --- 1. MATERIALS DEFINITION ---
  const primaryColor = new THREE.Color(skin.colorScheme.primary);
  const secondaryColor = new THREE.Color(skin.colorScheme.secondary);
  const accentColor = new THREE.Color(skin.colorScheme.accent);
  const glowColor = new THREE.Color(skin.colorScheme.glow);

  const primaryMat = new THREE.MeshStandardMaterial({
    color: primaryColor,
    roughness: 0.35,
    metalness: 0.2,
  });

  const secondaryMat = new THREE.MeshStandardMaterial({
    color: secondaryColor,
    roughness: 0.45,
    metalness: 0.25,
  });

  const accentMat = new THREE.MeshStandardMaterial({
    color: accentColor,
    roughness: 0.3,
    metalness: 0.15,
  });

  const glowMat = new THREE.MeshBasicMaterial({
    color: glowColor,
  });

  const whiteDMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.2,
    metalness: 0.1,
  });

  const capeMat = new THREE.MeshStandardMaterial({
    color: secondaryColor,
    roughness: 0.4,
    metalness: 0.1,
    side: THREE.DoubleSide,
  });

  // Transparent Crystal Glass Bubble Helmet with specular gloss & glowing rim
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xa5f3fc,
    transparent: true,
    opacity: 0.38,
    roughness: 0.05,
    metalness: 0.1,
    transmission: 0.65,
    ior: 1.45,
    depthWrite: false,
  });

  // Eye & Face Materials - High Contrast & Emissive for Chevron Eyes
  const eyeWhiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const eyeDarkMat = new THREE.MeshBasicMaterial({ color: 0x090d16 });
  const mouthMat = new THREE.MeshBasicMaterial({ color: 0x090d16 });

  const thrusterFlameMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.85,
  });

  const materials = {
    primary: primaryMat,
    secondary: secondaryMat,
    accent: accentMat,
    glow: glowMat,
    glass: glassMat,
    whiteD: whiteDMat,
    cape: capeMat,
    eyeWhite: eyeWhiteMat,
    eyeDark: eyeDarkMat,
    mouth: mouthMat,
    thrusterFlame: thrusterFlameMat,
  };

  // Main bobbing body container
  const bodyGroup = new THREE.Group();
  group.add(bodyGroup);

  // --- 2. TORSO & HOODIE ---
  // Main torso block (hoodie style)
  const torsoGeo = new THREE.BoxGeometry(0.82, 0.92, 0.52);
  const torsoMesh = new THREE.Mesh(torsoGeo, primaryMat);
  torsoMesh.position.y = 1.25;
  torsoMesh.castShadow = true;
  torsoMesh.receiveShadow = true;
  bodyGroup.add(torsoMesh);

  // Hoodie Bottom Hem Ring / Waistband
  const hemGeo = new THREE.BoxGeometry(0.85, 0.14, 0.54);
  const hemMesh = new THREE.Mesh(hemGeo, secondaryMat);
  hemMesh.position.set(0, 0.84, 0);
  hemMesh.castShadow = true;
  bodyGroup.add(hemMesh);

  // Kangaroo Front Pouch Pocket
  const pouchGeo = new THREE.BoxGeometry(0.55, 0.32, 0.09);
  const pouchMesh = new THREE.Mesh(pouchGeo, secondaryMat);
  pouchMesh.position.set(0, 1.05, 0.28);
  pouchMesh.castShadow = true;
  bodyGroup.add(pouchMesh);

  // Hoodie Neck Collar
  const collarGeo = new THREE.TorusGeometry(0.38, 0.1, 12, 24);
  collarGeo.rotateX(Math.PI / 2);
  const collarMesh = new THREE.Mesh(collarGeo, secondaryMat);
  collarMesh.position.set(0, 1.72, 0);
  bodyGroup.add(collarMesh);

  // --- 3. CHEST EMBLEM "D" ---
  // Construct 3D letter "D" on chest
  const emblemGroup = new THREE.Group();
  emblemGroup.position.set(0, 1.38, 0.28);

  // Vertical spine of 'D'
  const dSpineGeo = new THREE.BoxGeometry(0.08, 0.32, 0.05);
  const dSpine = new THREE.Mesh(dSpineGeo, whiteDMat);
  dSpine.position.set(-0.1, 0, 0);
  emblemGroup.add(dSpine);

  // Top & Bottom bars of 'D'
  const dTopGeo = new THREE.BoxGeometry(0.16, 0.07, 0.05);
  const dTop = new THREE.Mesh(dTopGeo, whiteDMat);
  dTop.position.set(-0.02, 0.125, 0);
  emblemGroup.add(dTop);

  const dBottom = new THREE.Mesh(dTopGeo, whiteDMat);
  dBottom.position.set(-0.02, -0.125, 0);
  emblemGroup.add(dBottom);

  // Curved loop of 'D'
  const dCurveGeo = new THREE.TorusGeometry(0.125, 0.04, 10, 16, Math.PI);
  dCurveGeo.rotateZ(-Math.PI / 2);
  const dCurve = new THREE.Mesh(dCurveGeo, whiteDMat);
  dCurve.position.set(0.05, 0, 0);
  emblemGroup.add(dCurve);

  bodyGroup.add(emblemGroup);
  const chestEmblemD = dSpine; // Anchor reference

  // --- 4. SUPERHERO CAPE ---
  const capeGroup = new THREE.Group();
  capeGroup.position.set(0, 1.68, -0.28);
  bodyGroup.add(capeGroup);

  const capeSegments: THREE.Mesh[] = [];
  const segmentCount = 4;
  const capeWidth = 0.76;
  const segmentHeight = 0.28;

  let prevAttachment: THREE.Object3D = capeGroup;
  for (let i = 0; i < segmentCount; i++) {
    const segGeo = new THREE.BoxGeometry(capeWidth * (1 + i * 0.08), segmentHeight, 0.03);
    const segMesh = new THREE.Mesh(segGeo, capeMat);
    segMesh.position.set(0, -segmentHeight / 2, 0);
    segMesh.castShadow = true;

    const segJoint = new THREE.Group();
    if (i > 0) {
      segJoint.position.set(0, -segmentHeight, 0);
    }
    segJoint.add(segMesh);
    prevAttachment.add(segJoint);
    prevAttachment = segJoint;
    capeSegments.push(segMesh);
  }

  // --- 5. HEAD & GLASS BUBBLE ASTRONAUT DOME ---
  const headGroup = new THREE.Group();
  headGroup.position.y = 2.1;
  bodyGroup.add(headGroup);

  // Glass Bubble Outer Helmet
  const helmetGeo = new THREE.SphereGeometry(0.68, 32, 32);
  const glassHelmetMesh = new THREE.Mesh(helmetGeo, glassMat);
  glassHelmetMesh.castShadow = true;
  headGroup.add(glassHelmetMesh);

  // Glowing Interior Neon Ring inside bottom of helmet
  const ringGeo = new THREE.TorusGeometry(0.56, 0.035, 12, 32);
  ringGeo.rotateX(Math.PI / 2);
  const helmetGlowRing = new THREE.Mesh(ringGeo, glowMat);
  helmetGlowRing.position.set(0, -0.32, 0);
  headGroup.add(helmetGlowRing);

  // --- 6. INNER FLOATING SPEECH-BUBBLE MASCOT FACE ---
  const innerFaceGroup = new THREE.Group();
  innerFaceGroup.position.set(0, 0.02, 0);
  headGroup.add(innerFaceGroup);

  // Main Speech Bubble Head Form (Pill / Rounded Box)
  const faceBodyGeo = new THREE.BoxGeometry(0.64, 0.44, 0.38);
  const faceBody = new THREE.Mesh(faceBodyGeo, primaryMat);
  faceBody.castShadow = true;
  innerFaceGroup.add(faceBody);

  // Speech Bubble Bottom-Right Tail/Pointer
  const tailGeo = new THREE.ConeGeometry(0.12, 0.22, 4);
  tailGeo.rotateZ(Math.PI * 0.75);
  const faceTail = new THREE.Mesh(tailGeo, primaryMat);
  faceTail.position.set(0.24, -0.25, 0.05);
  innerFaceGroup.add(faceTail);

  // --- CHEVRON EYES (< and >) ---
  // Left Eye: '<' Chevron Shape
  const leftEyeGroup = new THREE.Group();
  leftEyeGroup.position.set(-0.16, 0.04, 0.20);

  // White base quad rotated 45 deg
  const eyeQuadGeo = new THREE.BoxGeometry(0.11, 0.11, 0.02);
  const leftEyeWhite = new THREE.Mesh(eyeQuadGeo, eyeWhiteMat);
  leftEyeWhite.rotation.z = Math.PI / 4;
  leftEyeGroup.add(leftEyeWhite);

  // Inner black cut to make '<' chevron
  const innerCutGeo = new THREE.BoxGeometry(0.07, 0.07, 0.03);
  const leftEyeDark = new THREE.Mesh(innerCutGeo, eyeDarkMat);
  leftEyeDark.rotation.z = Math.PI / 4;
  leftEyeDark.position.set(0.03, 0, 0.005);
  leftEyeGroup.add(leftEyeDark);
  innerFaceGroup.add(leftEyeGroup);

  // Right Eye: '>' Chevron Shape
  const rightEyeGroup = new THREE.Group();
  rightEyeGroup.position.set(0.16, 0.04, 0.20);

  const rightEyeWhite = new THREE.Mesh(eyeQuadGeo, eyeWhiteMat);
  rightEyeWhite.rotation.z = Math.PI / 4;
  rightEyeGroup.add(rightEyeWhite);

  const rightEyeDark = new THREE.Mesh(innerCutGeo, eyeDarkMat);
  rightEyeDark.rotation.z = Math.PI / 4;
  rightEyeDark.position.set(-0.03, 0, 0.005);
  rightEyeGroup.add(rightEyeDark);
  innerFaceGroup.add(rightEyeGroup);

  // Cute Smile Mouth (Curved Arc)
  const smileGeo = new THREE.TorusGeometry(0.07, 0.022, 8, 16, Math.PI * 0.9);
  smileGeo.rotateZ(Math.PI * 1.05);
  const smileMesh = new THREE.Mesh(smileGeo, mouthMat);
  smileMesh.position.set(0, -0.06, 0.20);
  innerFaceGroup.add(smileMesh);

  // --- 7. ARMS & HANDS (THUMBS-UP READY) ---
  const leftArm = new THREE.Group();
  leftArm.position.set(-0.52, 1.55, 0);
  bodyGroup.add(leftArm);

  const shoulderGeo = new THREE.SphereGeometry(0.15, 12, 12);
  const leftShoulder = new THREE.Mesh(shoulderGeo, primaryMat);
  leftArm.add(leftShoulder);

  const sleeveUpperGeo = new THREE.CylinderGeometry(0.12, 0.13, 0.38, 12);
  const leftSleeveUpper = new THREE.Mesh(sleeveUpperGeo, primaryMat);
  leftSleeveUpper.position.y = -0.22;
  leftArm.add(leftSleeveUpper);

  // Arm Forearm & Wrist Cuff
  const sleeveForeGeo = new THREE.CylinderGeometry(0.12, 0.14, 0.35, 12);
  const leftSleeveFore = new THREE.Mesh(sleeveForeGeo, primaryMat);
  leftSleeveFore.position.y = -0.52;
  leftArm.add(leftSleeveFore);

  const cuffGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.08, 12);
  const leftCuff = new THREE.Mesh(cuffGeo, secondaryMat);
  leftCuff.position.y = -0.68;
  leftArm.add(leftCuff);

  // Glove Hand
  const gloveGeo = new THREE.SphereGeometry(0.12, 12, 12);
  const leftGlove = new THREE.Mesh(gloveGeo, primaryMat);
  leftGlove.position.y = -0.78;
  leftArm.add(leftGlove);

  // Right Arm (Thumbs up & running swing)
  const rightArm = new THREE.Group();
  rightArm.position.set(0.52, 1.55, 0);
  bodyGroup.add(rightArm);

  const rightShoulder = new THREE.Mesh(shoulderGeo, primaryMat);
  rightArm.add(rightShoulder);

  const rightSleeveUpper = new THREE.Mesh(sleeveUpperGeo, primaryMat);
  rightSleeveUpper.position.y = -0.22;
  rightArm.add(rightSleeveUpper);

  const rightSleeveFore = new THREE.Mesh(sleeveForeGeo, primaryMat);
  rightSleeveFore.position.y = -0.52;
  rightArm.add(rightSleeveFore);

  const rightCuff = new THREE.Mesh(cuffGeo, secondaryMat);
  rightCuff.position.y = -0.68;
  rightArm.add(rightCuff);

  const rightGlove = new THREE.Mesh(gloveGeo, primaryMat);
  rightGlove.position.y = -0.78;
  rightArm.add(rightGlove);

  // Thumb detail
  const thumbGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.12, 8);
  const rightThumb = new THREE.Mesh(thumbGeo, primaryMat);
  rightThumb.position.set(0.1, -0.74, 0.04);
  rightThumb.rotation.z = -Math.PI / 4;
  rightArm.add(rightThumb);

  // --- 8. LEGS & SNEAKERS ---
  const leftLeg = new THREE.Group();
  leftLeg.position.set(-0.24, 0.8, 0);
  bodyGroup.add(leftLeg);

  const legUpperGeo = new THREE.CylinderGeometry(0.13, 0.14, 0.44, 12);
  const leftLegUpper = new THREE.Mesh(legUpperGeo, primaryMat);
  leftLegUpper.position.y = -0.22;
  leftLeg.add(leftLegUpper);

  const legLowerGeo = new THREE.CylinderGeometry(0.13, 0.14, 0.44, 12);
  const leftLegLower = new THREE.Mesh(legLowerGeo, primaryMat);
  leftLegLower.position.y = -0.62;
  leftLeg.add(leftLegLower);

  // Sneaker / Athletic Shoe
  const shoeGeo = new THREE.BoxGeometry(0.26, 0.18, 0.44);
  const leftShoe = new THREE.Mesh(shoeGeo, primaryMat);
  leftShoe.position.set(0, -0.84, 0.06);
  leftShoe.castShadow = true;
  leftLeg.add(leftShoe);

  const soleGeo = new THREE.BoxGeometry(0.28, 0.07, 0.46);
  const leftSole = new THREE.Mesh(soleGeo, whiteDMat);
  leftSole.position.set(0, -0.92, 0.06);
  leftLeg.add(leftSole);

  // Right Leg
  const rightLeg = new THREE.Group();
  rightLeg.position.set(0.24, 0.8, 0);
  bodyGroup.add(rightLeg);

  const rightLegUpper = new THREE.Mesh(legUpperGeo, primaryMat);
  rightLegUpper.position.y = -0.22;
  rightLeg.add(rightLegUpper);

  const rightLegLower = new THREE.Mesh(legLowerGeo, primaryMat);
  rightLegLower.position.y = -0.62;
  rightLeg.add(rightLegLower);

  const rightShoe = new THREE.Mesh(shoeGeo, primaryMat);
  rightShoe.position.set(0, -0.84, 0.06);
  rightShoe.castShadow = true;
  rightLeg.add(rightShoe);

  const rightSole = new THREE.Mesh(soleGeo, whiteDMat);
  rightSole.position.set(0, -0.92, 0.06);
  rightLeg.add(rightSole);

  // --- 9. ION THRUSTER NOZZLES & FLAMES ---
  const thrusterHousingGeo = new THREE.CylinderGeometry(0.08, 0.1, 0.22, 10);
  const leftThruster = new THREE.Mesh(thrusterHousingGeo, secondaryMat);
  leftThruster.position.set(-0.2, 1.0, -0.32);
  bodyGroup.add(leftThruster);

  const rightThruster = new THREE.Mesh(thrusterHousingGeo, secondaryMat);
  rightThruster.position.set(0.2, 1.0, -0.32);
  bodyGroup.add(rightThruster);

  const flameGeo = new THREE.ConeGeometry(0.08, 0.45, 8);
  flameGeo.rotateX(Math.PI);
  const leftThrustFlame = new THREE.Mesh(flameGeo, thrusterFlameMat);
  leftThrustFlame.position.set(-0.2, 0.72, -0.32);
  leftThrustFlame.visible = false;
  bodyGroup.add(leftThrustFlame);

  const rightThrustFlame = new THREE.Mesh(flameGeo, thrusterFlameMat);
  rightThrustFlame.position.set(0.2, 0.72, -0.32);
  rightThrustFlame.visible = false;
  bodyGroup.add(rightThrustFlame);

  // --- 10. HOVERBOARD ---
  const hoverboardGroup = new THREE.Group();
  hoverboardGroup.position.set(0, 0.12, 0);
  hoverboardGroup.visible = false;
  group.add(hoverboardGroup);

  const boardGeo = new THREE.BoxGeometry(0.85, 0.08, 1.95);
  const boardMat = new THREE.MeshStandardMaterial({
    color: hoverboard.color,
    metalness: 0.8,
    roughness: 0.2,
  });
  const hoverboardMesh = new THREE.Mesh(boardGeo, boardMat);
  hoverboardMesh.castShadow = true;
  hoverboardGroup.add(hoverboardMesh);

  // Hoverboard Neon Rim & Deck Grip
  const rimGeo = new THREE.BoxGeometry(0.9, 0.04, 2.0);
  const rimMat = new THREE.MeshBasicMaterial({ color: hoverboard.trailColor });
  const boardRim = new THREE.Mesh(rimGeo, rimMat);
  hoverboardGroup.add(boardRim);

  const gripGeo = new THREE.BoxGeometry(0.72, 0.02, 1.6);
  const gripMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
  const deckGrip = new THREE.Mesh(gripGeo, gripMat);
  deckGrip.position.y = 0.05;
  hoverboardGroup.add(deckGrip);

  // Under-board Ion Levitation Thrusters
  const emitterGeo = new THREE.CylinderGeometry(0.12, 0.16, 0.06, 12);
  const frontEmitter = new THREE.Mesh(emitterGeo, rimMat);
  frontEmitter.position.set(0, -0.05, 0.65);
  hoverboardGroup.add(frontEmitter);

  const backEmitter = new THREE.Mesh(emitterGeo, rimMat);
  backEmitter.position.set(0, -0.05, -0.65);
  hoverboardGroup.add(backEmitter);

  // --- 11. SHIELD BUBBLE ---
  const shieldGeo = new THREE.SphereGeometry(1.65, 24, 24);
  const shieldMat = new THREE.MeshBasicMaterial({
    color: 0x00f5ff,
    transparent: true,
    opacity: 0.35,
    wireframe: true,
  });
  const shieldSphere = new THREE.Mesh(shieldGeo, shieldMat);
  shieldSphere.position.y = 1.2;
  shieldSphere.visible = false;
  group.add(shieldSphere);

  // --- 12. MAGNET ENERGY EFFECT ---
  const magnetEffect = new THREE.Group();
  const magnetRingGeo = new THREE.TorusGeometry(0.95, 0.04, 8, 24);
  const magnetRingMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
  const ring1 = new THREE.Mesh(magnetRingGeo, magnetRingMat);
  ring1.rotation.x = Math.PI / 2;
  magnetEffect.add(ring1);
  magnetEffect.position.y = 1.3;
  magnetEffect.visible = false;
  group.add(magnetEffect);

  return {
    group,
    bodyGroup,
    headGroup,
    innerFaceGroup,
    glassHelmetMesh,
    helmetGlowRing,
    chestEmblemD,
    capeGroup,
    capeSegments,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    leftThrustFlame,
    rightThrustFlame,
    hoverboardGroup,
    hoverboardMesh,
    shieldSphere,
    magnetEffect,
    materials,
  };
}

export function updateRobotAppearance(
  components: RobotMeshComponents,
  skin: MascotSkin,
  hoverboard: HoverboardItem
) {
  components.materials.primary.color.set(skin.colorScheme.primary);
  components.materials.secondary.color.set(skin.colorScheme.secondary);
  components.materials.accent.color.set(skin.colorScheme.accent);
  components.materials.glow.color.set(skin.colorScheme.glow);
  components.materials.cape.color.set(skin.colorScheme.secondary);

  (components.hoverboardMesh.material as THREE.MeshStandardMaterial).color.set(hoverboard.color);
}
