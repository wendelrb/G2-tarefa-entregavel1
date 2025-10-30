import * as THREE from 'three';

export class PoolAnimation {
  constructor(cueGroup, ballsGroup) {
    this.cueGroup = cueGroup;
    this.ballsGroup = ballsGroup;
    this.clock = new THREE.Clock();
    this.isAnimating = false;
    this.state = 'idle';
    this.timer = 0;
  }

  start() {
    if (this.isAnimating) return;
    this.isAnimating = true;
    this.state = 'cue-forward';
    this.timer = 0;
    this.clock.start();
  }

  update() {
    if (!this.isAnimating) return;

    const dt = this.clock.getDelta();
    this.timer += dt;

    const whiteBall = this.ballsGroup.children.find(b => b.userData.name === 'whiteBall');
    const cue = this.cueGroup.children.find(c => c.userData.name === 'cue');

    if (!whiteBall || !cue) return;

    if (this.state === 'cue-forward') {
      // Taco se move para frente
      cue.position.z -= 1.5 * dt;

      if (this.timer > 0.3) {
        this.state = 'ball-moving';
        this.timer = 0;
      }
    } else if (this.state === 'ball-moving') {
      // Bola branca se move
      const speed = 8;
      whiteBall.position.z -= speed * dt;
      
      // Para a animação após 3 segundos
      if (this.timer > 3) {
        this.state = 'done';
        this.isAnimating = false;
      }
    }
  }

  reset() {
    this.isAnimating = false;
    this.state = 'idle';
    this.timer = 0;

    const whiteBall = this.ballsGroup.children.find(b => b.userData.name === 'whiteBall');
    const cue = this.cueGroup.children.find(c => c.userData.name === 'cue');

    if (whiteBall) whiteBall.position.set(0, 1.35, 2.5);
    if (cue) {
      cue.position.set(0, 1.8, 2.2);
      cue.rotation.x = Math.PI / 3;
    }
  }
}