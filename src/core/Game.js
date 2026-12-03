import * as THREE from 'three';
import { EventBus } from './EventBus.js';
import { InputManager } from '../input/InputManager.js';
import { Collisions } from '../physics/Collisions.js';
import { createWorld } from '../world/World.js';
import { Player } from '../player/Player.js';
import { Settings } from '../systems/Settings.js';
import { Hud } from '../ui/Hud.js';

// Chef d'orchestre : crée les systèmes, les relie et lance la boucle.
export class Game {
  constructor() {
    this.events = new EventBus();
    this.settings = new Settings();

    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    document.body.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0b1220);
    this.scene.fog = new THREE.Fog(0x0b1220, 40, 220);

    this.camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );

    this.collisions = new Collisions();
    this.input = new InputManager(this.renderer.domElement);
    createWorld(this.scene, this.collisions);
    this.player = new Player(this);
    this.hud = new Hud(this);

    this.clock = new THREE.Clock();
    window.addEventListener('resize', () => this.onResize());
  }

  onResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }

  start() {
    const loop = () => {
      const dt = Math.min(this.clock.getDelta(), 0.05);
      this.input.update();
      this.player.update(dt);
      this.hud.update(dt);
      this.renderer.render(this.scene, this.camera);
      requestAnimationFrame(loop);
    };
    loop();
  }
}
