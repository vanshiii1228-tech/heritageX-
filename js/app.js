/**
 * heritageX - Main Application Entry & Controller
 * Integrates 3D Board, Pasa Dice Engine, Game Engine, Video Challenge System, Web Audio, and DOM Modals.
 */

import { GameEngine } from './gameEngine.js';
import { Board3D } from './board3d.js';
import { PasaDice3D } from './pasaDice3d.js';
import { VideoChallengeSystem } from './videoChallenge.js';
import { audioManager } from './audioManager.js';
import { AVATAR_DEFINITIONS } from './data/landmarksData.js';

class HeritageApp {
  constructor() {
    this.selectedPlayerCount = 2;
    this.playerConfigs = [];
    this.pendingLandmark = null;

    this.gameEngine = null;
    this.board3D = null;
    this.pasaDice3D = null;
    this.videoSystem = null;

    this.init();
  }

  init() {
    document.addEventListener('DOMContentLoaded', () => {
      this.setupDOMEventListeners();
      this.renderPlayerSetupRows();
    });
  }

  // Bind DOM Buttons & UI Controls
  setupDOMEventListeners() {
    // 1. Player Count Selection Chips
    const countChips = document.querySelectorAll('#player-count-chips .count-chip');
    countChips.forEach(chip => {
      chip.addEventListener('click', (e) => {
        audioManager.playStep();
        countChips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        this.selectedPlayerCount = parseInt(chip.dataset.count, 10);
        this.renderPlayerSetupRows();
      });
    });

    // 2. Play Game Button
    const startGameBtn = document.getElementById('start-game-btn');
    if (startGameBtn) {
      startGameBtn.addEventListener('click', () => {
        audioManager.initContext();
        audioManager.startAmbientMusic();
        this.collectPlayerConfigs();
        this.launchGame();
      });
    }

    // 3. Rules & Settings Modals
    this.bindModalTrigger('open-rules-btn', 'rules-modal');
    this.bindModalTrigger('open-settings-btn', 'settings-modal');
    this.bindModalTrigger('hud-rules-btn', 'rules-modal');
    this.bindModalTrigger('hud-settings-btn', 'settings-modal');

    // Close buttons for modals
    document.querySelectorAll('.modal-close-btn, .close-modal-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const modal = e.target.closest('.modal-overlay');
        if (modal) modal.classList.remove('active');
      });
    });

    // Settings Toggles
    const toggleSfx = document.getElementById('toggle-sfx');
    if (toggleSfx) {
      toggleSfx.addEventListener('change', (e) => audioManager.setSfxEnabled(e.target.checked));
    }

    const toggleMusic = document.getElementById('toggle-music');
    if (toggleMusic) {
      toggleMusic.addEventListener('change', (e) => audioManager.setMusicEnabled(e.target.checked));
    }

    const resetBtn = document.getElementById('reset-game-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (confirm('Reset current game and return to player setup menu?')) {
          location.reload();
        }
      });
    }

    // Explore Heritage Button on Landmark Banner
    const exploreBtn = document.getElementById('explore-heritage-btn');
    if (exploreBtn) {
      exploreBtn.addEventListener('click', () => {
        const banner = document.getElementById('landmark-banner-overlay');
        if (banner) banner.classList.remove('active');

        if (this.pendingLandmark && this.videoSystem) {
          this.videoSystem.openTopicCards(this.pendingLandmark);
          this.pendingLandmark = null;
        }
      });
    }
  }

  bindModalTrigger(btnId, modalId) {
    const btn = document.getElementById(btnId);
    const modal = document.getElementById(modalId);
    if (btn && modal) {
      btn.addEventListener('click', () => {
        audioManager.playStep();
        modal.classList.add('active');
      });
    }
  }

  // Render Player Configuration Rows (2-6 Players)
  renderPlayerSetupRows() {
    const container = document.getElementById('players-setup-list');
    if (!container) return;

    container.innerHTML = '';
    this.playerConfigs = [];

    const defaultNames = [
      'Mahatma Gandhi', 'Chandragupta', 'Rani Lakshmibai',
      'Shivaji Maharaj', 'Ranjit Singh', 'Ashoka Great'
    ];

    for (let i = 0; i < this.selectedPlayerCount; i++) {
      const defaultChar = AVATAR_DEFINITIONS[i % AVATAR_DEFINITIONS.length];
      
      const config = {
        index: i,
        name: defaultNames[i] || `Player ${i + 1}`,
        characterId: defaultChar.id
      };
      this.playerConfigs.push(config);

      const row = document.createElement('div');
      row.className = 'player-config-row';

      row.innerHTML = `
        <span style="font-family:var(--font-serif); font-weight:700; color:var(--color-gold-light); width:80px;">Player ${i + 1}:</span>
        <input type="text" value="${config.name}" placeholder="Enter Name" data-player-idx="${i}" class="player-name-input" />
        <div class="character-picker" data-player-idx="${i}">
          ${AVATAR_DEFINITIONS.map(char => `
            <img src="${char.image}" title="${char.name} (${char.title})" class="avatar-opt-img ${char.id === config.characterId ? 'selected' : ''}" data-char-id="${char.id}" />
          `).join('')}
        </div>
      `;

      // Event listener for name edit
      const nameInput = row.querySelector('.player-name-input');
      nameInput.addEventListener('input', (e) => {
        this.playerConfigs[i].name = e.target.value.trim() || `Player ${i + 1}`;
      });

      // Event listener for character picker
      const avatarImgs = row.querySelectorAll('.avatar-opt-img');
      avatarImgs.forEach(img => {
        img.addEventListener('click', () => {
          avatarImgs.forEach(a => a.classList.remove('selected'));
          img.classList.add('selected');
          this.playerConfigs[i].characterId = img.dataset.charId;
        });
      });

      container.appendChild(row);
    }
  }

  collectPlayerConfigs() {
    const inputs = document.querySelectorAll('.player-name-input');
    inputs.forEach((input, idx) => {
      if (this.playerConfigs[idx]) {
        this.playerConfigs[idx].name = input.value.trim() || `Player ${idx + 1}`;
      }
    });
  }

  // Launch Main 3D Game Stage
  launchGame() {
    document.getElementById('welcome-screen').style.display = 'none';
    const gameScreen = document.getElementById('game-screen');
    gameScreen.classList.add('active');

    // 1. Initialize Game Engine
    this.gameEngine = new GameEngine({
      updateTurnUI: (activePlayer) => this.updateTurnHUD(activePlayer),
      updatePlayerPanels: (players, currentIdx) => this.updateSidebarPanels(players, currentIdx),
      showVictoryModal: (winnerPlayer, rank) => this.showVictoryCelebration(winnerPlayer, rank),
      showFinalLeaderboard: (finishedPlayers) => this.showFinalLeaderboardModal(finishedPlayers)
    });

    // 2. Initialize 3D Isometric Spiral Board
    const canvasBox = document.getElementById('canvas-container');
    this.board3D = new Board3D(canvasBox, (landmarkData) => {
      this.handleLandmarkFocusArrival(landmarkData);
    });

    // 3. Initialize Interactive 3D Pasa Dice
    const diceBox = document.getElementById('pasa-dice-canvas-box');
    this.pasaDice3D = new PasaDice3D(diceBox, (rolledNumber) => {
      this.gameEngine.handleDiceRoll(rolledNumber);
    });

    // 4. Initialize Topic Card & Video Challenge Engine
    this.videoSystem = new VideoChallengeSystem({}, (isCorrect, pointDelta, spaceDelta) => {
      this.gameEngine.handleChallengeResult(isCorrect, pointDelta, spaceDelta);
    });

    // 5. Connect Subsystems
    this.gameEngine.bindSubsystems(this.board3D, this.pasaDice3D, this.videoSystem);

    // 6. Setup Game State & Pawns
    this.gameEngine.setupGame(this.playerConfigs);
  }

  // Update Top HUD Turn Badge
  updateTurnHUD(activePlayer) {
    const badgeName = document.getElementById('turn-player-name');
    const badgeDot = document.getElementById('turn-player-dot');

    if (badgeName && activePlayer) {
      badgeName.textContent = `${activePlayer.name}'s Turn (${activePlayer.characterName})`;
    }
    if (badgeDot && activePlayer) {
      badgeDot.style.color = activePlayer.color;
    }
  }

  // Update Left Sidebar Player Cards
  updateSidebarPanels(players, currentIdx) {
    const sidebar = document.getElementById('player-panels-sidebar');
    if (!sidebar) return;

    sidebar.innerHTML = '';

    players.forEach((player, idx) => {
      const card = document.createElement('div');
      card.className = `player-hud-card ${idx === currentIdx ? 'active-turn' : ''}`;
      if (player.isWinner) card.style.opacity = '0.65';

      card.innerHTML = `
        <img src="${player.avatarImage}" class="hud-avatar-img" style="border-color:${player.color};" />
        <div class="hud-player-info">
          <div class="hud-player-name">${player.name} ${player.isWinner ? '👑' : ''}</div>
          <div class="hud-player-char">${player.characterName} • Space ${player.position}</div>
        </div>
        <div class="hud-player-coins">
          <img src="assets/coin.svg" class="coin-icon-img" alt="Coin" />
          <span>${player.heritagePoints}</span>
        </div>
      `;

      sidebar.appendChild(card);
    });
  }

  // Trigger Landmark Focus Notification Banner
  handleLandmarkFocusArrival(landmarkData) {
    this.pendingLandmark = landmarkData;

    const banner = document.getElementById('landmark-banner-overlay');
    const eraTag = document.getElementById('banner-era-tag');
    const locTitle = document.getElementById('banner-location-name');

    if (!banner || !eraTag || !locTitle) return;

    eraTag.textContent = landmarkData.era.toUpperCase();
    eraTag.style.color = landmarkData.eraColor || '#FFB300';
    locTitle.textContent = landmarkData.name;

    banner.classList.add('active');
    audioManager.playCoinSound();
  }

  // Victory Celebration Handler
  showVictoryCelebration(winnerPlayer, rank) {
    const modal = document.getElementById('victory-modal');
    const titleEl = document.getElementById('victory-title');
    const subEl = document.getElementById('victory-sub');
    const leaderboardBox = document.getElementById('victory-leaderboard-box');
    const continueBtn = document.getElementById('victory-continue-btn');

    if (!modal) return;

    const rankSuffixes = ['1st', '2nd', '3rd', '4th', '5th', '6th'];
    const rankTxt = rankSuffixes[rank - 1] || `${rank}th`;

    titleEl.textContent = `${winnerPlayer.name.toUpperCase()} FINISHED AT THE CENTER!`;
    subEl.textContent = `👑 Achieved ${rankTxt} Place with ${winnerPlayer.heritagePoints} Heritage Points!`;

    // Leaderboard list
    leaderboardBox.innerHTML = `
      <h3 style="font-family:var(--font-serif); color:#FFE082; margin-bottom:10px;">🏆 Finish Leaderboard:</h3>
      ${this.gameEngine.finishedPlayers.map(p => `
        <div style="display:flex; justify-content:space-between; padding:6px 0; border-bottom:1px solid rgba(255,255,255,0.1);">
          <span><strong>#${p.rank}</strong> ${p.name} (${p.characterName})</span>
          <span style="color:#FFB300;">💰 ${p.heritagePoints} Points</span>
        </div>
      `).join('')}
    `;

    continueBtn.onclick = () => {
      modal.classList.remove('active');
      this.gameEngine.advanceToNextTurn();
    };

    modal.classList.add('active');
  }

  showFinalLeaderboardModal(finishedPlayers) {
    const modal = document.getElementById('victory-modal');
    const titleEl = document.getElementById('victory-title');
    const subEl = document.getElementById('victory-sub');
    const leaderboardBox = document.getElementById('victory-leaderboard-box');
    const continueBtn = document.getElementById('victory-continue-btn');

    if (!modal) return;

    titleEl.textContent = '🎉 GAME COMPLETED! ALL PLAYERS FINISHED!';
    subEl.textContent = 'Congratulations to all historic explorers of heritageX!';

    leaderboardBox.innerHTML = `
      <h3 style="font-family:var(--font-serif); color:#FFE082; margin-bottom:10px;">🏆 Final Grand Standings:</h3>
      ${finishedPlayers.map(p => `
        <div style="display:flex; justify-content:space-between; padding:8px 12px; margin-bottom:6px; background:rgba(255,215,0,0.1); border-radius:8px;">
          <span><strong>#${p.rank}</strong> ${p.name} (${p.characterName})</span>
          <span style="color:#FFB300; font-weight:700;">💰 ${p.heritagePoints} Points</span>
        </div>
      `).join('')}
    `;

    continueBtn.textContent = '🔄 Play Again / New Setup';
    continueBtn.onclick = () => {
      location.reload();
    };

    modal.classList.add('active');
  }
}

// Instantiate App
new HeritageApp();
