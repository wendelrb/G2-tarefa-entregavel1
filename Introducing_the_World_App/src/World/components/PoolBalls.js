import * as THREE from 'three';

export class PoolBalls {
  static create() {
    const group = new THREE.Group();
    const ballRadius = 0.15;
    const ballMaterial = new THREE.MeshStandardMaterial({
      roughness: 0.3,
      metalness: 0.2
    });

    // Bola branca (cue ball)
    const whiteBallGeo = new THREE.SphereGeometry(ballRadius, 32, 32);
    const whiteMaterial = ballMaterial.clone();
    whiteMaterial.color.set(0xffffff);
    const whiteBall = new THREE.Mesh(whiteBallGeo, whiteMaterial);
    whiteBall.position.set(0, 1.35, 2.5);
    whiteBall.castShadow = true;
    whiteBall.receiveShadow = true;
    whiteBall.userData.name = 'whiteBall';
    group.add(whiteBall);

    // Cores para as bolas (numeradas 1-15)
    const colors = [
      0xff0000, 0xffa500, 0xffff00, 0x00ff00,
      0x00ffff, 0x0000ff, 0xff00ff, 0x000000,
      0xff4444, 0xffaa44, 0xffff44, 0x44ff44,
      0x44ffff, 0x4444ff, 0xff44ff
    ];

    // Triângulo de bolas (formação padrão)
    const startX = -0.5;
    const startZ = -1.8;
    const spacing = ballRadius * 2.2;
    let ballIndex = 0;

    for (let row = 0; row < 5; row++) {
      for (let col = 0; col <= row; col++) {
        const x = startX + col * spacing - (row * spacing) / 2;
        const z = startZ - row * spacing;
        
        if (ballIndex < colors.length) {
          const ballGeo = new THREE.SphereGeometry(ballRadius, 32, 32);
          const ballMat = ballMaterial.clone();
          ballMat.color.set(colors[ballIndex]);
          const ball = new THREE.Mesh(ballGeo, ballMat);
          ball.position.set(x, 1.2, z);
          ball.castShadow = true;
          ball.receiveShadow = true;
          ball.userData.ballIndex = ballIndex;
          group.add(ball);
          ballIndex++;
        }
      }
    }

    return group;
  }
}