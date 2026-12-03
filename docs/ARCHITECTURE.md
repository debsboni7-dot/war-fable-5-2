# Architecture technique

Principe : chaque système est un module indépendant. `Game` les crée et les relie, `EventBus` permet de communiquer sans dépendance directe.

| Dossier | Rôle | État |
|---|---|---|
| `src/core/` | `Game` (boucle, rendu), `EventBus` | en place |
| `src/input/` | `InputManager` : actions unifiées (clavier/souris) | clavier/souris seulement |
| `src/physics/` | `Collisions` : registre de boîtes englobantes | registre rempli, pas encore utilisé par le joueur |
| `src/player/` | `Player` : déplacement FPS | FPS seul, pas de corps 3D |
| `src/world/` | `World` : sol, éclairage, bâtiments provisoires | provisoire |
| `src/systems/` | `Settings` : réglages sauvegardés (localStorage) | en place |
| `src/ui/` | `Hud` | vide (HUD dans index.html) |

## À créer dans les phases suivantes

`weapons/`, `ai/`, `vehicles/`, `audio/`, et `public/assets/` pour les modèles, textures et sons.

## Règles

- Les systèmes de jeu lisent des **actions** (`input.move`, `input.actions`), jamais des touches.
- Un système n'importe pas un autre système : il passe par `Game` ou par `EventBus`.
- La carte est générée avec une graine fixe : même ville à chaque lancement.

## Statut des tests

Cette réorganisation n'a **pas été exécutée ni testée** (aucun accès à un navigateur depuis cet environnement). Elle est censée garder le comportement précédent : à vérifier avec `npm run dev`.
