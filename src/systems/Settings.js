// Paramètres du jeu, sauvegardés dans le navigateur (localStorage).
const KEY = 'witw-ff-settings';
const DEFAULTS = { quality: 'medium', sensitivity: 1 };

export class Settings {
  constructor() {
    this.values = { ...DEFAULTS };
    try {
      Object.assign(this.values, JSON.parse(localStorage.getItem(KEY) || '{}'));
    } catch {
      // paramètres illisibles : on garde les valeurs par défaut
    }
  }

  get(name) {
    return this.values[name];
  }

  set(name, value) {
    this.values[name] = value;
    try {
      localStorage.setItem(KEY, JSON.stringify(this.values));
    } catch {
      // stockage indisponible : le réglage reste valable pour la session
    }
  }
}
