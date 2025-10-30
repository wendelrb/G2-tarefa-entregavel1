import * as THREE from "three";

import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GuiControls } from './systems/GuiControls.js';

import { Camera } from './components/Camera.js';
// import { Sphere } from './components/Sphere.js';
import { Scene } from './components/Scene.js';
import { Light } from './components/Light.js';

import { Renderer } from './systems/Renderer.js';
import { Resizer } from './systems/Resizer.js';

// NOVOS IMPORTS PARA SINUCA
import { PoolTable } from './components/PoolTable.js';
import { PoolBalls } from './components/PoolBalls.js';
import { PoolCue } from './components/PoolCue.js';
import { PoolAnimation } from './systems/PoolAnimation.js';

// Variáveis de módulo
let camera;
let renderer;
let scene;
let controls;
let sphere;
let resizer;
let poolAnimation; // NOVA VARIÁVEL

class World {
  constructor(container) {
    camera = Camera.create();
    renderer = Renderer.create();
    container.append(renderer.domElement);
    resizer = new Resizer(container, camera, renderer);

    // Permite controle da camera com mouse e teclado  
    controls = new OrbitControls(camera, renderer.domElement);
    controls.listenToKeyEvents(window);

    // sphere = Sphere.create();
    // sphere.position.x = 0;
    // sphere.position.y = 1;
    // sphere.position.z = 4;
    scene = Scene.create();

    // Carregar imagem de fundo da cena    
    Scene.setBackgroundTexture(scene, 'src/World/assets/textures/backgrounds/starry_night_sky.jpg');

    // Agrupar elementos da cena para iluminação e sombras
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // Adiciona grid de referência
    Scene.addGridHelper(scene, 10, 10).helper.visible = false;

    // Adiciona eixos de referência
    Scene.addAxesHelper(scene, 8).helper.visible = false;

    // Adiciona helper da câmera
    Scene.addCameraHelper(scene, camera).helper.visible = false;

    // Adiciona piso (floor)
    // mainGroup.add(Floor.createBoxFloor(10, 10, 0.4));

    // CRIANDO MESA DE SINUCA
    const poolTable = PoolTable.create();
    mainGroup.add(poolTable);

    // CRIANDO BOLAS DE SINUCA
    const poolBalls = PoolBalls.create();
    mainGroup.add(poolBalls);

    // CRIANDO TACO DE SINUCA
    const poolCue = PoolCue.create();
    mainGroup.add(poolCue);

    // CRIANDO SISTEMA DE ANIMAÇÃO
    poolAnimation = new PoolAnimation(poolCue, poolBalls);

    // Iluminação
    const ambientLight = Light.createAmbientLight(0xffffff, 0.5);
    mainGroup.add(ambientLight);

    const directionalLight = Light.createDirectionalLight(0, 5, 0, 0xff0000, 0.5);

    // Adiciona helper da iluminação
    const dlHelper = Light.createDirectionalLightHelper(directionalLight, 3);
    dlHelper.visible = true;

    mainGroup.add(directionalLight, dlHelper);

    //mainGroup.add(sphere);

    // Mostra controle de propriedades na tela (dat.GUI)
    const guiControls = new GuiControls();
    guiControls.addSceneFolder(scene);
    guiControls.addCameraFolder(camera, controls);
    guiControls.addLightFolder(ambientLight);
    guiControls.addLightFolder(directionalLight, dlHelper);
  }

  async init() {
    // Método init vazio (ou com inicializações assincronas se precisar)
  }

  render() {
    renderer.setAnimationLoop(() => {
      poolAnimation.update();
      controls.update();
      renderer.render(scene, camera);
    });
  }

  // NOVOS MÉTODOS PÚBLICOS
  startPoolShot() {
    poolAnimation.start();
  }

  resetPoolShot() {
    poolAnimation.reset();
  }
}

export { World };