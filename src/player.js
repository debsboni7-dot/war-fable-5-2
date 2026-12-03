import * as THREE from 'three';

// Joueur Ogo : vue FPS, déplacement clavier/souris (PC).
// TODO: vue TPS, tactile Android, manette PS4, armes, collisions.
export class Player {
  constructor(camera, domElement) {
    this.camera = camera;
    this.dom = domElement;
    this.height = 1.7;
    this.velocityY = 0;
    this.onGround = true;
    this.yaw = 0;
    this.pitch = 0;
    this.keys = {};
    camera.position.set(0, this.height, 0);

    domElement.addEventListener('click', () => domElement.requestPointerLock());
    document.addEventListener('mousemove', (e) => {
      if (document.pointerLockElement !== domElement) return;
      this.yaw -= e.movementX * 0.002;
      this.pitch = Math.max(-1.5, Math.min(1.5, this.pitch - e.movementY * 0.002));
    });
    window.addEventListener('keydown', (e) => (this.keys[e.code] = true));
    window.addEventListener('keyup', (e) => (this.keys[e.code] = false));
  }

  update(dt) {
    const k = this.keys;
    const speed = (k['ShiftLeft'] ? 9 : 5) * dt;
    const forward = (k['KeyW'] || k['KeyZ'] ? 1 : 0) - (k['KeyS'] ? 1 : 0);
    const strafe = (k['KeyD'] ? 1 : 0) - (k['KeyA'] || k['KeyQ'] ? 1 : 0);

    const sin = Math.sin(this.yaw);
    const cos = Math.cos(this.yaw);
    this.camera.position.x += (-sin * forward + cos * strafe) * speed;
    this.camera.position.z += (-cos * forward - sin * strafe) * speed;

    if (k['Space'] && this.onGround) {
      this.velocityY = 7;
      this.onGround = false;
    }
    this.velocityY -= 20 * dt;
    this.camera.position.y += this.velocityY * dt;
    if (this.camera.position.y <= this.height) {
      this.camera.position.y = this.height;
      this.velocityY = 0;
      this.onGround = true;
    }

    this.camera.rotation.set(this.pitch, this.yaw, 0, 'YXZ');
  }
}
