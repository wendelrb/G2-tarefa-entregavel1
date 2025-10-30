import * as THREE from 'three';

export class PoolCue {
  static create() {
    const group = new THREE.Group();

    // Taco (cilindro alongado - MAIOR)
    const cueGeometry = new THREE.CylinderGeometry(0.025, 0.025, 2.5, 16);
    const cueMaterial = new THREE.MeshStandardMaterial({
      color: 0x8b4513,
      roughness: 0.7
    });
    const cue = new THREE.Mesh(cueGeometry, cueMaterial);
    cue.rotation.x = Math.PI / 3; // Rotação em X para ficar inclinado
    cue.position.set(0, 1.8, 2.2); // Mais alto e para frente
    cue.castShadow = true;
    cue.userData.name = 'cue';
    group.add(cue);

    // Ponta do taco (branca)
    const tipGeometry = new THREE.SphereGeometry(0.035, 16, 16);
    const tipMaterial = new THREE.MeshStandardMaterial({
      color: 0xf5f5dc,
      roughness: 0.4
    });
    const tip = new THREE.Mesh(tipGeometry, tipMaterial);
    tip.position.set(0.8, 1.2, 1.8); // Ponta próxima à bola branca
    tip.castShadow = true;
    group.add(tip);

    return group;
  }
}