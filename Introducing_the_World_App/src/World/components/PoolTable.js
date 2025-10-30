import * as THREE from 'three';

export class PoolTable {
  static create() {
    const group = new THREE.Group();

    // Tampo da mesa (verde)
    const tableGeometry = new THREE.BoxGeometry(12, 0.3, 6);
    const tableMaterial = new THREE.MeshStandardMaterial({
      color: 0x1a5f2a,
      roughness: 0.4,
      metalness: 0.1
    });
    const tableTop = new THREE.Mesh(tableGeometry, tableMaterial);
    tableTop.position.y = 1;
    tableTop.castShadow = true;
    tableTop.receiveShadow = true;
    group.add(tableTop);

    // Lateral traseira
    const sideGeometry = new THREE.BoxGeometry(12, 0.8, 0.3);
    const sideMaterial = new THREE.MeshStandardMaterial({
      color: 0x2a2a2a,
      roughness: 0.6
    });

    const sideBack = new THREE.Mesh(sideGeometry, sideMaterial);
    sideBack.position.set(0, 0.6, -3.15);
    sideBack.castShadow = true;
    group.add(sideBack);

    // Lateral frontal
    const sideFront = new THREE.Mesh(sideGeometry, sideMaterial);
    sideFront.position.set(0, 0.6, 3.15);
    sideFront.castShadow = true;
    group.add(sideFront);

    // Lateral esquerda
    const sideLeftGeometry = new THREE.BoxGeometry(0.3, 0.8, 6.6);
    const sideLeft = new THREE.Mesh(sideLeftGeometry, sideMaterial);
    sideLeft.position.set(-6.15, 0.6, 0);
    sideLeft.castShadow = true;
    group.add(sideLeft);

    // Lateral direita
    const sideRight = new THREE.Mesh(sideLeftGeometry, sideMaterial);
    sideRight.position.set(6.15, 0.6, 0);
    sideRight.castShadow = true;
    group.add(sideRight);

    // Pés da mesa
    const legGeometry = new THREE.BoxGeometry(0.4, 1, 0.4);
    const legMaterial = new THREE.MeshStandardMaterial({
      color: 0x1a1a1a,
      roughness: 0.7
    });

    const positions = [
      [-5.5, -0.5, -2.5],
      [5.5, -0.5, -2.5],
      [-5.5, -0.5, 2.5],
      [5.5, -0.5, 2.5]
    ];

    positions.forEach(pos => {
      const leg = new THREE.Mesh(legGeometry, legMaterial);
      leg.position.set(...pos);
      leg.castShadow = true;
      group.add(leg);
    });

    return group;
  }
}