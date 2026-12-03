// Joueur Ogo : vue FPS pour l'instant (comportement identique à avant).
// TODO: corps 3D, caméra TPS, armes, collisions.
export class Player {
  constructor(game) {
    this.game = game;
    this.camera = game.camera;
    this.input = game.input;
    this.height = 1.7;
    this.velocityY = 0;
    this.onGround = true;
    this.yaw = 0;
    this.pitch = 0;
    this.camera.position.set(0, this.height, 0);
  }

  update(dt) {
    const look = this.input.consumeLook();
    this.yaw -= look.x * 0.002;
    this.pitch = Math.max(-1.5, Math.min(1.5, this.pitch - look.y * 0.002));

    const { move, actions } = this.input;
    const speed = (actions.sprint ? 9 : 5) * dt;
    const sin = Math.sin(this.yaw);
    const cos = Math.cos(this.yaw);
    this.camera.position.x += (-sin * move.y + cos * move.x) * speed;
    this.camera.position.z += (-cos * move.y - sin * move.x) * speed;

    if (actions.jump && this.onGround) {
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
