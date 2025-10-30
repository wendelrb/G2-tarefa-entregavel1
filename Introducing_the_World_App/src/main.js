import { World } from "./World/World.js";
const container = document.querySelector('#scene-container');
const world = new World(container);
await world.init();
world.render();

// Criar botões de controle
const shotButton = document.createElement('button');
shotButton.textContent = 'Dar Taco';
shotButton.style.cssText = `
  position: absolute;
  top: 20px;
  left: 20px;
  padding: 12px 24px;
  font-size: 16px;
  background: #4CAF50;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  z-index: 100;
`;
document.body.appendChild(shotButton);

const resetButton = document.createElement('button');
resetButton.textContent = 'Resetar';
resetButton.style.cssText = `
  position: absolute;
  top: 20px;
  left: 140px;
  padding: 12px 24px;
  font-size: 16px;
  background: #2196F3;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  z-index: 100;
`;
document.body.appendChild(resetButton);

// Event listeners
shotButton.addEventListener('click', () => world.startPoolShot());
resetButton.addEventListener('click', () => world.resetPoolShot());