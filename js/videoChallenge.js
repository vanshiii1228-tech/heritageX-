/**
 * heritageX - Topic Card Selection, Video Challenge & MCQ Trivia Engine
 * Renders traditional Indian card decks, 30-second educational video player with timer, and trivia verification.
 */

import { audioManager } from './audioManager.js';

export class VideoChallengeSystem {
  constructor(uiContainers, onChallengeComplete) {
    this.containers = uiContainers; // { cardModal, videoModal, quizModal }
    this.onChallengeComplete = onChallengeComplete; // callback(isCorrect, pointDelta, spaceDelta)

    this.currentLandmark = null;
    this.selectedTopicKey = null;
    this.selectedTopicData = null;
    this.videoTimerInterval = null;
    this.videoTimeRemaining = 30;
  }

  // Step 1: Open Topic Card Selection Deck
  openTopicCards(landmarkData) {
    this.currentLandmark = landmarkData;

    const modal = document.getElementById('topic-card-modal');
    const locationTitle = document.getElementById('card-location-name');
    const cardsContainer = document.getElementById('topic-cards-grid');

    if (!modal || !cardsContainer) return;

    locationTitle.textContent = landmarkData.name;
    cardsContainer.innerHTML = '';

    const topics = [
      { key: 'Culture', title: 'Culture', icon: '🎨', color: '#D4AF37', desc: 'Arts, Philosophy & Life' },
      { key: 'Traditions', title: 'Traditions', icon: '📜', color: '#E65100', desc: 'Customs & Heritage Practices' },
      { key: 'Events', title: 'Historical Events', icon: '⚔️', color: '#C2185B', desc: 'Milestones & Conquests' },
      { key: 'Monuments', title: 'Famous Monuments', icon: '🏛️', color: '#0288D1', desc: 'Architecture & Wonders' }
    ];

    topics.forEach(topic => {
      const cardEl = document.createElement('div');
      cardEl.className = 'heritage-topic-card';
      cardEl.style.borderColor = topic.color;

      cardEl.innerHTML = `
        <div class="card-inner">
          <div class="card-icon" style="background:${topic.color}">${topic.icon}</div>
          <div class="card-header">${topic.title}</div>
          <div class="card-desc">${topic.desc}</div>
          <div class="card-action-btn" style="background:${topic.color}">Explore Topic</div>
        </div>
      `;

      cardEl.addEventListener('click', () => {
        audioManager.playStep();
        this.selectTopic(topic.key);
      });

      cardsContainer.appendChild(cardEl);
    });

    modal.classList.add('active');
  }

  // Step 2: Select Topic & Launch 30-Second Video Challenge
  selectTopic(topicKey) {
    document.getElementById('topic-card-modal').classList.remove('active');

    this.selectedTopicKey = topicKey;
    this.selectedTopicData = this.currentLandmark.topics[topicKey];

    if (!this.selectedTopicData) {
      console.error('Missing topic data for key:', topicKey);
      return;
    }

    this.openVideoModal();
  }

  openVideoModal() {
    const videoModal = document.getElementById('video-challenge-modal');
    const titleEl = document.getElementById('video-title');
    const subtitleEl = document.getElementById('video-subtitle');
    const transcriptEl = document.getElementById('video-transcript');
    const timerText = document.getElementById('video-timer-text');
    const timerBar = document.getElementById('video-timer-bar');
    const continueBtn = document.getElementById('video-continue-btn');
    const youtubeFrame = document.getElementById('youtube-video-player');

    if (!videoModal || !youtubeFrame) return;

    titleEl.textContent = this.selectedTopicData.title;
    subtitleEl.textContent = `${this.currentLandmark.name} • ${this.selectedTopicKey}`;
    transcriptEl.textContent = this.selectedTopicData.summary;

    continueBtn.disabled = true;
    continueBtn.classList.add('disabled');
    continueBtn.textContent = '🔒 Watch Video to Unlock Question (30s)';

    // Get exact assigned YouTube Video ID
    const youtubeId = this.selectedTopicData.youtubeId || this.currentLandmark.youtubeId || 'Ephz18BZD6w';
    const embedUrl = `https://www.youtube.com/embed/${youtubeId}?enablejsapi=1&autoplay=1&controls=1&rel=0`;

    // Load YouTube video into iframe
    youtubeFrame.src = embedUrl;

    // 30-Second Countdown & Watch-to-Unlock Mechanic
    this.videoTimeRemaining = 30;
    timerText.textContent = '00:30';
    timerBar.style.width = '100%';

    clearInterval(this.videoTimerInterval);
    this.videoTimerInterval = setInterval(() => {
      if (this.videoTimeRemaining > 0) {
        this.videoTimeRemaining--;
      }

      const formattedTime = `00:${this.videoTimeRemaining < 10 ? '0' : ''}${this.videoTimeRemaining}`;
      timerText.textContent = formattedTime;

      const pct = (this.videoTimeRemaining / 30) * 100;
      timerBar.style.width = `${pct}%`;

      if (this.videoTimeRemaining <= 0) {
        clearInterval(this.videoTimerInterval);
        continueBtn.disabled = false;
        continueBtn.classList.remove('disabled');
        continueBtn.textContent = '✨ Proceed to Quiz Question ➔';
      }
    }, 1000);

    continueBtn.onclick = () => {
      if (this.videoTimeRemaining <= 0 || !continueBtn.disabled) {
        // Stop YouTube video playback on exit
        youtubeFrame.src = '';
        clearInterval(this.videoTimerInterval);
        videoModal.classList.remove('active');
        this.openQuizModal();
      }
    };

    videoModal.classList.add('active');
  }

  // Step 3: Open Multiple-Choice Question Modal
  openQuizModal() {
    const quizModal = document.getElementById('quiz-challenge-modal');
    const questionText = document.getElementById('quiz-question-text');
    const optionsGrid = document.getElementById('quiz-options-grid');
    const feedbackBox = document.getElementById('quiz-feedback-box');

    if (!quizModal || !optionsGrid) return;

    questionText.textContent = this.selectedTopicData.question;
    optionsGrid.innerHTML = '';
    feedbackBox.style.display = 'none';

    this.selectedTopicData.options.forEach((optText, optIdx) => {
      const optBtn = document.createElement('button');
      optBtn.className = 'quiz-option-btn';
      optBtn.innerHTML = `<span class="opt-label">${String.fromCharCode(65 + optIdx)}</span> ${optText}`;

      optBtn.onclick = () => {
        // Disable all options once clicked
        const allBtns = optionsGrid.querySelectorAll('.quiz-option-btn');
        allBtns.forEach(b => b.disabled = true);

        const isCorrect = optIdx === this.selectedTopicData.correctIndex;
        if (isCorrect) {
          optBtn.classList.add('correct');
          audioManager.playCorrectSound();
          audioManager.playCoinSound();

          feedbackBox.className = 'feedback-box success';
          feedbackBox.innerHTML = `
            <h3>🎉 Correct Answer!</h3>
            <p>You earned <strong>+100 Heritage Points</strong>!</p>
          `;
        } else {
          optBtn.classList.add('wrong');
          const correctBtn = allBtns[this.selectedTopicData.correctIndex];
          if (correctBtn) correctBtn.classList.add('correct');

          audioManager.playWrongSound();
          feedbackBox.className = 'feedback-box wrong';
          feedbackBox.innerHTML = `
            <h3>❌ Incorrect Answer!</h3>
            <p>Moving <strong>2 spaces backward</strong> along the spiral.</p>
          `;
        }

        feedbackBox.style.display = 'block';

        setTimeout(() => {
          quizModal.classList.remove('active');
          if (this.onChallengeComplete) {
            const pointDelta = isCorrect ? 100 : 0;
            const spaceDelta = isCorrect ? 0 : -2;
            this.onChallengeComplete(isCorrect, pointDelta, spaceDelta);
          }
        }, 2200);
      };

      optionsGrid.appendChild(optBtn);
    });

    quizModal.classList.add('active');
  }
}
