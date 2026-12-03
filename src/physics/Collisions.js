// Registre de collisions (boîtes englobantes alignées sur les axes).
// Le joueur ne l'utilise pas encore : les collisions viennent au jalon suivant.
export class Collisions {
  constructor() {
    this.boxes = [];
  }

  addBox(box3) {
    this.boxes.push(box3);
  }
}
