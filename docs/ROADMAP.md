# Feuille de route — WAR IN THE WORLD: FUTURE FRONT

Stack : Three.js + Vite.

- [ ] **1. Socle technique** — structure du projet, boucle de jeu, contrôles PC (fait en base), Android (tactile), PS4 (Gamepad API)
- [ ] **2. Joueur Ogo** — déplacement, caméra FPS/TPS, visée, tir, rechargement, changement d'armes
- [ ] **3. Monde** — ville futuriste en ruines (gratte-ciel, routes, épaves), collisions, bâtiments et portes interactifs
- [ ] **4. Déploiement** — hélicoptère, saut en parachute, atterrissage libre
- [ ] **5. Véhicules** — motos et véhicules militaires pilotables
- [ ] **6. IA ennemie** — poursuite, réaction au joueur, combat entre factions
- [ ] **7. Battle Royale** — zone qui rétrécit, ressources, survie
- [ ] **8. Effets et optimisation** — particules, explosions, éclairage, performances par plateforme

## Notes

- Le web limite le réalisme graphique : prévoir des modèles glTF optimisés, des textures compressées (KTX2) et un niveau de détail adapté au mobile.
- Le support PS4 passe par le navigateur et la Gamepad API.
