/**
 * heritageX - Traditional 3D Pasa Dice Engine
 * Inspired by the Mahabharata ancient Indian Pasa dice, functioning strictly as 1-6 standard die.
 */

import { audioManager } from './audioManager.js';

export class PasaDice3D {
  constructor(containerElement, onRollComplete) {
    this.container = containerElement;
    this.onRollComplete = onRollComplete;
    this.isRolling = false;
    this.enabled = true;
    this.currentValue = 1;

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.diceMesh = null;
    this.animId = null;

    this.init3D();
  }

  init3D() {
    if (!this.container || typeof THREE === 'undefined') return;

    const width = this.container.clientWidth || 160;
    const height = this.container.clientHeight || 160;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    this.camera.position.set(0, 0, 6.5);

    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;

    this.container.appendChild(this.renderer.domElement);

    // Lights
    const ambient = new THREE.AmbientLight(0xffffff, 0.7);
    const dirLight = new THREE.DirectionalLight(0xfffaed, 1.2);
    dirLight.position.set(4, 6, 5);
    this.scene.add(ambient, dirLight);

    // Create 3D Traditional Pasa Dice Mesh
    this.createDiceMesh();

    // Render loop
    const animate = () => {
      this.animId = requestAnimationFrame(animate);
      if (this.diceMesh && !this.isRolling) {
        this.diceMesh.rotation.y += 0.005;
        this.diceMesh.rotation.x += 0.003;
      }
      this.renderer.render(this.scene, this.camera);
    };
    animate();

    // Click trigger
    this.container.addEventListener('click', () => {
      if (this.enabled && !this.isRolling) {
        this.roll();
      }
    });
  }

  createDiceMesh() {
    // Ancient Indian Pasa shape (Oblong cuboid ratio 1.2 : 1.2 : 2.0)
    const geometry = new THREE.BoxGeometry(2.0, 2.0, 2.0);

    // Canvas texture generator for traditional Pasa ivory/wood with red dots
    const materials = [];
    const faceDots = [1, 6, 2, 5, 3, 4]; // standard opposite faces sum to 7

    faceDots.forEach(num => {
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 256;
      const ctx = canvas.getContext('2d');

      // Antique parchment/ivory wood background
      const grad = ctx.createRadialGradient(128, 128, 20, 128, 128, 140);
      grad.addColorStop(0, '#FFF3E0');
      grad.addColorStop(0.7, '#FFE082');
      grad.addColorStop(1, '#BCAAA4');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 256, 256);

      // Traditional Brass Gold Rim Border
      ctx.strokeStyle = '#8D6E63';
      ctx.lineWidth = 12;
      ctx.strokeRect(6, 6, 244, 244);

      ctx.strokeStyle = '#D4AF37';
      ctx.lineWidth = 6;
      ctx.strokeRect(14, 14, 228, 228);

      // Draw traditional red engraved dots
      ctx.fillStyle = '#B71C1C';
      ctx.strokeStyle = '#7F0000';
      ctx.lineWidth = 3;

      const drawDot = (x, y) => {
        ctx.beginPath();
        ctx.arc(x, y, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Inner highlight
        ctx.fillStyle = '#FF8A80';
        ctx.beginPath();
        ctx.arc(x - 5, y - 5, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#B71C1C';
      };

      const c = 128;
      const l = 68;
      const r = 188;
      const t = 68;
      const b = 188;

      if (num === 1) {
        drawDot(c, c);
      } else if (num === 2) {
        drawDot(l, t);
        drawDot(r, b);
      } else if (num === 3) {
        drawDot(l, t);
        drawDot(c, c);
        drawDot(r, b);
      } else if (num === 4) {
        drawDot(l, t);
        drawDot(r, t);
        drawDot(l, b);
        drawDot(r, b);
      } else if (num === 5) {
        drawDot(l, t);
        drawDot(r, t);
        drawDot(c, c);
        drawDot(l, b);
        drawDot(r, b);
      } else if (num === 6) {
        drawDot(l, t);
        drawDot(r, t);
        drawDot(l, c);
        drawDot(r, c);
        drawDot(l, b);
        drawDot(r, b);
      }

      const texture = new THREE.CanvasTexture(canvas);
      materials.push(new THREE.MeshStandardMaterial({ map: texture, roughness: 0.4 }));
    });

    this.diceMesh = new THREE.Mesh(geometry, materials);
    this.diceMesh.castShadow = true;
    this.scene.add(this.diceMesh);
  }

  // Target rotations for each face number (1 to 6)
  getRotationForValue(value) {
    const rotMap = {
      1: { x: 0, y: -Math.PI / 2, z: 0 },
      6: { x: 0, y: Math.PI / 2, z: 0 },
      2: { x: Math.PI / 2, y: 0, z: 0 },
      5: { x: -Math.PI / 2, y: 0, z: 0 },
      3: { x: 0, y: 0, z: 0 },
      4: { x: 0, y: Math.PI, z: 0 }
    };
    return rotMap[value] || rotMap[1];
  }

  roll() {
    if (this.isRolling || !this.enabled) return;

    this.isRolling = true;
    this.enabled = false;
    audioManager.playDiceRoll();

    // Generate random value 1 to 6
    const rolledValue = Math.floor(Math.random() * 6) + 1;
    this.currentValue = rolledValue;

    const startRot = { x: this.diceMesh.rotation.x, y: this.diceMesh.rotation.y, z: this.diceMesh.rotation.z };
    const targetRot = this.getRotationForValue(rolledValue);

    // Add extra full turns for tumbling effect
    const extraTurns = Math.PI * 4;
    const finalRotX = targetRot.x + extraTurns;
    const finalRotY = targetRot.y + extraTurns;
    const finalRotZ = targetRot.z + extraTurns;

    const duration = 1200; // ms
    const startTime = performance.now();

    const animateRoll = (time) => {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic
      const ease = 1 - Math.pow(1 - progress, 3);

      this.diceMesh.rotation.x = startRot.x + (finalRotX - startRot.x) * ease;
      this.diceMesh.rotation.y = startRot.y + (finalRotY - startRot.y) * ease;
      this.diceMesh.rotation.z = startRot.z + (finalRotZ - startRot.z) * ease;

      // Vertical bounce height
      this.diceMesh.position.y = Math.sin(progress * Math.PI) * 1.2;

      if (progress < 1) {
        requestAnimationFrame(animateRoll);
      } else {
        this.diceMesh.position.y = 0;
        this.diceMesh.rotation.set(targetRot.x, targetRot.y, targetRot.z);
        this.isRolling = false;

        if (this.onRollComplete) {
          this.onRollComplete(rolledValue);
        }
      }
    };

    requestAnimationFrame(animateRoll);
  }

  setEnabled(enabled) {
    this.enabled = enabled;
    if (this.container) {
      if (enabled) {
        this.container.classList.remove('disabled');
      } else {
        this.container.classList.add('disabled');
      }
    }
  }
}
