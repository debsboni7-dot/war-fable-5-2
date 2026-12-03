// Entrées unifiées. Les systèmes de jeu lisent des actions, jamais des touches.
// Aujourd'hui : clavier + souris. Tactile et manette seront ajoutés ici.
export class InputManager {
  constructor(domElement) {
    this.dom = domElement;
    this.keys = {};
    this.lookDelta = { x: 0, y: 0 };
    this.move = { x: 0, y: 0 };
    this.actions = { jump: false, sprint: false };

    domElement.addEventListener('click', () => domElement.requestPointerLock());
    document.addEventListener('mousemove', (e) => {
      if (document.pointerLockElement !== domElement) return;
      this.lookDelta.x += e.movementX;
      this.lookDelta.y += e.movementY;
    });
    window.addEventListener('keydown', (e) => (this.keys[e.code] = true));
    window.addEventListener('keyup', (e) => (this.keys[e.code] = false));
  }

  // Recalcule les actions à chaque image.
  update() {
    const k = this.keys;
    this.move.y = (k['KeyW'] || k['KeyZ'] ? 1 : 0) - (k['KeyS'] ? 1 : 0);
    this.move.x = (k['KeyD'] ? 1 : 0) - (k['KeyA'] || k['KeyQ'] ? 1 : 0);
    this.actions.jump = !!k['Space'];
    this.actions.sprint = !!k['ShiftLeft'];
  }

  // Retourne le mouvement de regard accumulé puis le remet à zéro.
  consumeLook() {
    const look = { x: this.lookDelta.x, y: this.lookDelta.y };
    this.lookDelta.x = 0;
    this.lookDelta.y = 0;
    return look;
  }
}
