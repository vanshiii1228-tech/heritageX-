/**
 * heritageX - Main Game Engine State Machine & Multi-Player Turn Controller
 * Manages player states, sequential turns, dice rolls, movement triggers, scoring, and multi-winner finish order.
 */

import { AVATAR_DEFINITIONS } from './data/landmarksData.js';
import { audioManager } from './audioManager.js';

export class GameEngine {
  constructor(uiCallbacks) {
    this.uiCallbacks = uiCallbacks; // { updateTurnUI, updatePlayerPanels, showVictoryModal, showLandmarkBanner }

    this.players = [];
    this.currentPlayerIndex = 0;
    this.finishedPlayers = []; // List of finished player objects in order of finish
    this.isTurnInProgress = false;
    this.gameCompleted = false;

    this.board3D = null;
    this.pasaDice3D = null;
    this.videoSystem = null;
  }

  // Setup Game with 2-6 Players
  setupGame(playerConfigs) {
    this.players = playerConfigs.map((config, idx) => {
      const avatarDef = AVATAR_DEFINITIONS.find(a => a.id === config.characterId) || AVATAR_DEFINITIONS[0];
      return {
        id: `player_${idx + 1}`,
        index: idx,
        name: config.name || `Player ${idx + 1}`,
        characterId: config.characterId,
        characterName: avatarDef.name,
        avatarImage: avatarDef.image,
        color: avatarDef.color,
        position: 0,
        heritagePoints: 0,
        isWinner: false,
        rank: null
      };
    });

    this.currentPlayerIndex = 0;
    this.finishedPlayers = [];
    this.isTurnInProgress = false;
    this.gameCompleted = false;

    if (this.board3D) {
      this.board3D.setupPlayers(this.players);
    }

    this.notifyUIUpdate();
  }

  // Bind 3D Subsystems
  bindSubsystems(board3D, pasaDice3D, videoSystem) {
    this.board3D = board3D;
    this.pasaDice3D = pasaDice3D;
    this.videoSystem = videoSystem;
  }

  // Current Active Player Object
  getCurrentPlayer() {
    return this.players[this.currentPlayerIndex];
  }

  // Execute Dice Roll Action
  async handleDiceRoll(rolledNumber) {
    if (this.isTurnInProgress || this.gameCompleted) return;

    this.isTurnInProgress = true;
    if (this.pasaDice3D) this.pasaDice3D.setEnabled(false);

    const player = this.getCurrentPlayer();
    const startTile = player.position;
    const targetTile = Math.min(49, startTile + rolledNumber);

    // Step-by-step movement
    if (this.board3D) {
      await this.board3D.movePlayerPawn(
        player.index,
        startTile,
        targetTile,
        (currentTile) => {
          player.position = currentTile;
          this.notifyUIUpdate();
        }
      );
    } else {
      player.position = targetTile;
      this.notifyUIUpdate();
    }

    // Check if player reached the center (Tile 49)
    if (player.position >= 49 && !player.isWinner) {
      this.handlePlayerWin(player);
      return;
    }

    // Hand turn to next player if not waiting on landmark focus
    this.finishTurnSequence();
  }

  // Handle Landmark Landing Challenge Completion Callback
  handleChallengeResult(isCorrect, pointDelta, spaceDelta) {
    const player = this.getCurrentPlayer();

    if (pointDelta > 0) {
      player.heritagePoints += pointDelta;
      audioManager.playCoinSound();
    }

    // Apply backward penalty movement if wrong answer
    if (spaceDelta < 0) {
      const oldPos = player.position;
      const newPos = Math.max(0, oldPos + spaceDelta);
      player.position = newPos;

      if (this.board3D) {
        this.board3D.movePlayerPawn(player.index, oldPos, newPos, (pos) => {
          player.position = pos;
          this.notifyUIUpdate();
        });
      }
    }

    this.notifyUIUpdate();
    this.advanceToNextTurn();
  }

  // Complete player turn and rotate to next active player
  finishTurnSequence() {
    // If not waiting on landmark focus, advance turn directly
    if (!this.board3D || !this.board3D.isCameraFocusedOnLandmark) {
      this.advanceToNextTurn();
    }
  }

  advanceToNextTurn() {
    // Check if all players have finished
    const activePlayers = this.players.filter(p => !p.isWinner);

    if (activePlayers.length === 0) {
      this.gameCompleted = true;
      this.isTurnInProgress = false;
      if (this.uiCallbacks.showFinalLeaderboard) {
        this.uiCallbacks.showFinalLeaderboard(this.finishedPlayers);
      }
      return;
    }

    // Find next non-finished player
    let nextIdx = (this.currentPlayerIndex + 1) % this.players.length;
    while (this.players[nextIdx].isWinner) {
      nextIdx = (nextIdx + 1) % this.players.length;
    }

    this.currentPlayerIndex = nextIdx;
    this.isTurnInProgress = false;

    if (this.pasaDice3D) this.pasaDice3D.setEnabled(true);
    if (this.board3D) this.board3D.focusOnPawn(this.currentPlayerIndex, false);

    this.notifyUIUpdate();
  }

  // Winning Handler (1st, 2nd, 3rd place system)
  handlePlayerWin(player) {
    player.isWinner = true;
    const rank = this.finishedPlayers.length + 1;
    player.rank = rank;

    this.finishedPlayers.push(player);

    audioManager.playVictoryFanfare();

    if (this.uiCallbacks.showVictoryModal) {
      this.uiCallbacks.showVictoryModal(player, rank);
    }
  }

  notifyUIUpdate() {
    if (this.uiCallbacks.updateTurnUI) {
      this.uiCallbacks.updateTurnUI(this.getCurrentPlayer());
    }
    if (this.uiCallbacks.updatePlayerPanels) {
      this.uiCallbacks.updatePlayerPanels(this.players, this.currentPlayerIndex);
    }
  }
}
