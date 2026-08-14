/**
 * heritageX - 3D Isometric Spiral Board & Exploration Camera Controller
 * Implements Archimedean 3D spiral timeline, landmark positioning, camera follow & landmark focus modes.
 */

import { LANDMARKS_DATA, ERA_DEFINITIONS } from './data/landmarksData.js';
import { createLandmark3DModel } from './landmarks.js';
import { createPlayer3DPawn } from './characters.js';
import { audioManager } from './audioManager.js';

export class Board3D {
  constructor(canvasContainer, onLandmarkFocusComplete) {
    this.container = canvasContainer;
    this.onLandmarkFocusComplete = onLandmarkFocusComplete;

    this.scene = null;
    this.camera = null;
    this.renderer = null;

    this.tileCoordinates = []; // 50 3D Vector3 positions
    this.tileMeshes = [];
    this.landmarkMeshesMap = new Map(); // spaceIndex -> 3D Mesh
    this.playerPawnsMap = new Map(); // playerIndex -> 3D Pawn Mesh

    this.cameraTargetPos = new THREE.Vector3(0, 0, 0);
    this.cameraLookAtTarget = new THREE.Vector3(0, 0, 0);
    this.isCameraFocusedOnLandmark = false;

    this.initScene();
    this.buildSpiralBoard();
    this.setupLighting();
    this.setupRenderLoop();
  }

  initScene() {
    if (!this.container || typeof THREE === 'undefined') return;

    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x120806);
    this.scene.fog = new THREE.FogExp2(0x120806, 0.015);

    // 3D Isometric Perspective Camera
    this.camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 500);

    // Default Overview Camera position
    this.defaultCamOffset = new THREE.Vector3(0, 32, 38);
    this.camera.position.copy(this.defaultCamOffset);
    this.camera.lookAt(0, 0, 0);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.container.appendChild(this.renderer.domElement);

    window.addEventListener('resize', () => this.handleResize());
  }

  handleResize() {
    if (!this.container || !this.renderer || !this.camera) return;
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  setupLighting() {
    // Ambient warmth
    const ambientLight = new THREE.AmbientLight(0xfff3e0, 0.8);
    this.scene.add(ambientLight);

    // Royal Sun Directional Light with Shadows
    const sunLight = new THREE.DirectionalLight(0xffecb3, 1.5);
    sunLight.position.set(25, 45, 30);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 0.5;
    sunLight.shadow.camera.far = 150;
    const d = 35;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    this.scene.add(sunLight);

    // Fill Light
    const fillLight = new THREE.DirectionalLight(0x80deea, 0.4);
    fillLight.position.set(-25, 20, -25);
    this.scene.add(fillLight);

    // Center Golden Spotlight (ISRO / Modern Victory Shrine)
    const centerSpot = new THREE.SpotLight(0xffd54f, 2.0);
    centerSpot.position.set(0, 20, 0);
    centerSpot.target.position.set(0, 0, 0);
    centerSpot.angle = Math.PI / 6;
    centerSpot.penumbra = 0.5;
    this.scene.add(centerSpot);
  }

  buildSpiralBoard() {
    const TOTAL_TILES = 50;
    const TURNS = 3.2;
    const maxRadius = 24.0;
    const minRadius = 1.8;

    const goldMat = new THREE.MeshStandardMaterial({ color: 0xD4AF37, roughness: 0.3, metalness: 0.6 });
    const stoneGeo = new THREE.CylinderGeometry(1.2, 1.3, 0.4, 8);

    // Ground Parchment Map Base
    const groundGeo = new THREE.CylinderGeometry(28, 30, 0.5, 32);
    const groundMat = new THREE.MeshStandardMaterial({ color: 0x1A0D08, roughness: 0.9 });
    const groundMesh = new THREE.Mesh(groundGeo, groundMat);
    groundMesh.position.y = -0.5;
    groundMesh.receiveShadow = true;
    this.scene.add(groundMesh);

    // Decorative Royal Indian Mandava Rim around board
    const borderRing = new THREE.Mesh(
      new THREE.TorusGeometry(28.5, 0.8, 8, 48),
      new THREE.MeshStandardMaterial({ color: 0x4A148C, metalness: 0.6, roughness: 0.3 })
    );
    borderRing.rotation.x = Math.PI / 2;
    borderRing.position.y = -0.2;
    this.scene.add(borderRing);

    // Calculate 50 3D Spiral Coordinates
    for (let i = 0; i < TOTAL_TILES; i++) {
      const progress = i / (TOTAL_TILES - 1);
      const angle = progress * TURNS * Math.PI * 2 + (Math.PI / 4);
      const radius = maxRadius * (1 - progress * 0.92);
      
      // Gentle stepped elevation upward toward center
      const yPos = progress * 2.8;

      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;

      const pos = new THREE.Vector3(x, yPos, z);
      this.tileCoordinates.push(pos);

      // Determine Era for tile color
      const eraDef = ERA_DEFINITIONS.find(e => i >= e.startTile && i <= e.endTile) || ERA_DEFINITIONS[0];
      const eraColor = new THREE.Color(eraDef.color);

      // Check if space has a 3D Landmark
      const landmarkData = LANDMARKS_DATA.find(l => l.spaceIndex === i);

      // Tile Mesh
      const tileMat = new THREE.MeshStandardMaterial({
        color: eraColor,
        roughness: 0.5,
        metalness: 0.2
      });

      const tileMesh = new THREE.Mesh(stoneGeo, tileMat);
      tileMesh.position.copy(pos);
      tileMesh.position.y = yPos;
      tileMesh.receiveShadow = true;
      tileMesh.castShadow = true;

      // Add Gold Rim border to tile
      const rim = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.08, 6, 16), goldMat);
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 0.2;
      tileMesh.add(rim);

      // Special highlight for landmark tiles
      if (landmarkData) {
        const starGeo = new THREE.TorusGeometry(1.35, 0.1, 6, 16);
        const starMat = new THREE.MeshStandardMaterial({ color: 0xFFD54F, metalness: 0.9, roughness: 0.1 });
        const starMesh = new THREE.Mesh(starGeo, starMat);
        starMesh.rotation.x = Math.PI / 2;
        starMesh.position.y = 0.22;
        tileMesh.add(starMesh);

        // Build 3D Miniature Landmark Model
        const landmarkModel = createLandmark3DModel(landmarkData.modelType, THREE, landmarkData.eraColor);
        landmarkModel.position.copy(pos);
        landmarkModel.position.y = yPos + 0.2;
        this.scene.add(landmarkModel);
        this.landmarkMeshesMap.set(i, landmarkModel);
      }

      this.scene.add(tileMesh);
      this.tileMeshes.push(tileMesh);
    }
  }

  // Create & Register 3D Player Pawns
  setupPlayers(playersList) {
    // Clear existing pawns
    this.playerPawnsMap.forEach(pawn => this.scene.remove(pawn));
    this.playerPawnsMap.clear();

    playersList.forEach((player, idx) => {
      const pawnMesh = createPlayer3DPawn(player.characterId, idx, THREE);
      const startPos = this.tileCoordinates[player.position || 0];
      
      // Offset multiple pawns slightly on the same tile
      const offset = this.getPawnOffset(idx, playersList.length);
      pawnMesh.position.set(startPos.x + offset.x, startPos.y + 0.3, startPos.z + offset.z);

      this.scene.add(pawnMesh);
      this.playerPawnsMap.set(idx, pawnMesh);
    });

    // Focus camera on first player
    if (playersList.length > 0) {
      this.focusOnPawn(0, false);
    }
  }

  getPawnOffset(playerIndex, totalPlayers) {
    const angle = (playerIndex / totalPlayers) * Math.PI * 2;
    const dist = 0.45;
    return { x: Math.cos(angle) * dist, z: Math.sin(angle) * dist };
  }

  // Smooth Step-by-Step Movement Animation along the spiral path
  async movePlayerPawn(playerIndex, fromTileIndex, toTileIndex, onStepCallback) {
    const pawn = this.playerPawnsMap.get(playerIndex);
    if (!pawn) return;

    const isForward = toTileIndex >= fromTileIndex;
    const stepDir = isForward ? 1 : -1;
    const totalSteps = Math.abs(toTileIndex - fromTileIndex);

    let currentTile = fromTileIndex;

    for (let step = 0; step < totalSteps; step++) {
      currentTile += stepDir;
      currentTile = Math.max(0, Math.min(49, currentTile));

      const targetPos = this.tileCoordinates[currentTile];
      const offset = this.getPawnOffset(playerIndex, 6);
      const endX = targetPos.x + offset.x;
      const endY = targetPos.y + 0.3;
      const endZ = targetPos.z + offset.z;

      // Animate hop from current pos to end pos
      await this.animateHop(pawn, endX, endY, endZ, 240);

      audioManager.playStep();
      if (onStepCallback) onStepCallback(currentTile);

      // Camera smoothly follows player during step
      this.cameraLookAtTarget.lerp(new THREE.Vector3(endX, endY, endZ), 0.6);
      this.cameraTargetPos.copy(this.cameraLookAtTarget).add(this.defaultCamOffset);
    }

    // Check if landed on landmark space
    const landmarkData = LANDMARKS_DATA.find(l => l.spaceIndex === toTileIndex);
    if (landmarkData) {
      await this.zoomToLandmark(toTileIndex, landmarkData);
    } else {
      this.isCameraFocusedOnLandmark = false;
    }
  }

  animateHop(mesh, targetX, targetY, targetZ, durationMs) {
    return new Promise(resolve => {
      const startX = mesh.position.x;
      const startY = mesh.position.y;
      const startZ = mesh.position.z;

      const startTime = performance.now();

      const updateHop = (now) => {
        const elapsed = now - startTime;
        const p = Math.min(elapsed / durationMs, 1);

        // Linear lerp for X and Z
        mesh.position.x = startX + (targetX - startX) * p;
        mesh.position.z = startZ + (targetZ - startZ) * p;

        // Arc height Y
        const arcY = Math.sin(p * Math.PI) * 0.7;
        mesh.position.y = startY + (targetY - startY) * p + arcY;

        if (p < 1) {
          requestAnimationFrame(updateHop);
        } else {
          mesh.position.set(targetX, targetY, targetZ);
          resolve();
        }
      };

      requestAnimationFrame(updateHop);
    });
  }

  // Smooth Camera Zoom to 3D Landmark & Highlight Effect
  async zoomToLandmark(spaceIndex, landmarkData) {
    this.isCameraFocusedOnLandmark = true;
    const landmarkPos = this.tileCoordinates[spaceIndex];

    // Focus camera closely on landmark
    this.cameraLookAtTarget.copy(landmarkPos);
    this.cameraTargetPos.set(landmarkPos.x + 3, landmarkPos.y + 4.5, landmarkPos.z + 6);

    // Pulse highlight landmark model
    const landmarkModel = this.landmarkMeshesMap.get(spaceIndex);
    if (landmarkModel) {
      const startScale = landmarkModel.scale.x;
      let angle = 0;

      const pulseId = setInterval(() => {
        angle += 0.2;
        const scaleVal = startScale + Math.sin(angle) * 0.15;
        landmarkModel.scale.set(scaleVal, scaleVal, scaleVal);
      }, 30);

      setTimeout(() => {
        clearInterval(pulseId);
        landmarkModel.scale.set(startScale, startScale, startScale);
      }, 1500);
    }

    if (this.onLandmarkFocusComplete) {
      this.onLandmarkFocusComplete(landmarkData);
    }
  }

  focusOnPawn(playerIndex, instant = false) {
    const pawn = this.playerPawnsMap.get(playerIndex);
    if (!pawn) return;

    this.cameraLookAtTarget.copy(pawn.position);
    this.cameraTargetPos.copy(pawn.position).add(this.defaultCamOffset);

    if (instant) {
      this.camera.position.copy(this.cameraTargetPos);
      this.camera.lookAt(this.cameraLookAtTarget);
    }
  }

  resetCameraOverview() {
    this.isCameraFocusedOnLandmark = false;
    this.cameraLookAtTarget.set(0, 0, 0);
    this.cameraTargetPos.copy(this.defaultCamOffset);
  }

  setupRenderLoop() {
    const render = () => {
      requestAnimationFrame(render);

      if (this.camera && this.renderer && this.scene) {
        // Smooth Lerp Camera Position & LookAt
        this.camera.position.lerp(this.cameraTargetPos, 0.05);

        const currentLookAt = new THREE.Vector3();
        this.camera.getWorldDirection(currentLookAt);

        // Smooth target lookat
        this.camera.lookAt(this.cameraLookAtTarget);

        this.renderer.render(this.scene, this.camera);
      }
    };
    render();
  }
}
