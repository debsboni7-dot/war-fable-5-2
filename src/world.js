import * as THREE from 'three';

// Ville futuriste de test : sol + gratte-ciel générés aléatoirement.
// TODO: remplacer par une vraie ville (modèles glTF, routes, épaves, intérieurs).
export function createWorld(scene) {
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

  const mat = new THREE.MeshStandardMaterial({ color: 0x39424f, roughness: 0.8, metalness: 0.2 });
  for (let i = 0; i < 120; i++) {
    const w = 8 + Math.random() * 14;
    const d = 8 + Math.random() * 14;
    const h = 15 + Math.random() * 90;
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    b.position.set((Math.random() - 0.5) * 500, h / 2, (Math.random() - 0.5) * 500);
    // Garde une zone de départ dégagée autour du joueur
    if (Math.hypot(b.position.x, b.position.z) < 25) continue;
    b.castShadow = true;
    b.receiveShadow = true;
    scene.add(b);
  }
}
