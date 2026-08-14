/**
 * heritageX - 3D Character Pawns & Player Tokens
 * Renders 3D tokens representing the 6 historic Indian characters on the spiral board.
 */

import { AVATAR_DEFINITIONS } from './data/landmarksData.js';

export function createPlayer3DPawn(characterId, playerIndex, THREE) {
  const charDef = AVATAR_DEFINITIONS.find(a => a.id === characterId) || AVATAR_DEFINITIONS[0];
  const group = new THREE.Group();

  // Player Color Palette
  const playerColors = [
    0xE53935, // Player 1: Crimson Red
    0x1E88E5, // Player 2: Royal Blue
    0x43A047, // Player 3: Emerald Green
    0xFB8C00, // Player 4: Deep Orange
    0x8E24AA, // Player 5: Imperial Purple
    0x00ACC1  // Player 6: Turquoise Cyan
  ];

  const themeColor = playerColors[playerIndex % playerColors.length];

  // 1. Golden Pedestal Base
  const baseGeo = new THREE.CylinderGeometry(0.4, 0.48, 0.15, 16);
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xFFD54F, metalness: 0.8, roughness: 0.2 });
  const baseMesh = new THREE.Mesh(baseGeo, goldMat);
  baseMesh.position.y = 0.075;
  baseMesh.castShadow = true;
  group.add(baseMesh);

  // 2. Color-coded Player Ring
  const ringGeo = new THREE.TorusGeometry(0.42, 0.06, 8, 24);
  const colorMat = new THREE.MeshStandardMaterial({ color: themeColor, roughness: 0.3, metalness: 0.3 });
  const ringMesh = new THREE.Mesh(ringGeo, colorMat);
  ringMesh.rotation.x = Math.PI / 2;
  ringMesh.position.y = 0.15;
  group.add(ringMesh);

  // 3. Royal Pawn Body (Traditional Indian Chess / Goti Piece)
  const bodyGeo = new THREE.CylinderGeometry(0.18, 0.35, 0.7, 16);
  const bodyMesh = new THREE.Mesh(bodyGeo, colorMat);
  bodyMesh.position.y = 0.5;
  bodyMesh.castShadow = true;
  group.add(bodyMesh);

  // Middle ring accent
  const waistGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.08, 16);
  const waistMesh = new THREE.Mesh(waistGeo, goldMat);
  waistMesh.position.y = 0.82;
  group.add(waistMesh);

  // 4. Head Sphere
  const headGeo = new THREE.SphereGeometry(0.25, 16, 16);
  const headMesh = new THREE.Mesh(headGeo, colorMat);
  headMesh.position.y = 1.05;
  headMesh.castShadow = true;
  group.add(headMesh);

  // 5. Crown Kalash Spire
  const crownGeo = new THREE.ConeGeometry(0.12, 0.3, 12);
  const crownMesh = new THREE.Mesh(crownGeo, goldMat);
  crownMesh.position.y = 1.35;
  group.add(crownMesh);

  // Attach metadata
  group.userData = {
    characterId: charDef.id,
    characterName: charDef.name,
    playerIndex: playerIndex,
    playerColor: themeColor
  };

  group.scale.set(0.7, 0.7, 0.7);

  return group;
}
