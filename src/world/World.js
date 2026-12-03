import * as THREE from 'three';

// Générateur pseudo-aléatoire à graine : la ville est identique à chaque lancement.
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Ville futuriste de test : sol + gratte-ciel provisoires.
// TODO: routes, trottoirs, épaves, modèles glTF, intérieurs.
export function createWorld(scene, collisions) {
  scene.add(new THREE.HemisphereLight(0x88aaff, 0x222233, 0.7));
  const sun = new THREE.DirectionalLight(0xffffff, 1.1);
  sun.position.set(60, 100, 40);
  sun.castShadow = true;
  scene.add(sun);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(600, 600),
    new THREE.MeshStandardMaterial({ color: 0x1b1f27, roughness: 0.95 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const rand = mulberry32(1337);
  const mat = new THREE.MeshStandardMaterial({ color: 0x39424f, roughness: 0.8, metalness: 0.2 });
  for (let i = 0; i < 120; i++) {
    const w = 8 + rand() * 14;
    const d = 8 + rand() * 14;
    const h = 15 + rand() * 90;
    const x = (rand() - 0.5) * 500;
    const z = (rand() - 0.5) * 500;
    // Zone de départ dégagée autour du joueur
    if (Math.hypot(x, z) < 25) continue;
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    b.position.set(x, h / 2, z);
    b.castShadow = true;
    b.receiveShadow = true;
    scene.add(b);
    collisions.addBox(new THREE.Box3().setFromObject(b));
  }
}
