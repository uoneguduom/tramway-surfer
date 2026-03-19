import * as THREE from "three";
import { PLAYER_WIDTH, STAND_PLAYER_HEIGTH, GRAVITY } from "./config";

export default class Player extends THREE.Object3D {
  constructor(scene) {
    super();
    this.scene = scene;
    this.canJump = true;
    this.velocity = 0;
    const geometry = new THREE.BoxGeometry(
      PLAYER_WIDTH,
      STAND_PLAYER_HEIGTH,
      PLAYER_WIDTH,
    );
    const material = new THREE.MeshStandardMaterial({
      color: "rgb(235, 64, 52)",
    });
    const mesh = new THREE.Mesh(geometry, material);
    this.add(mesh);
    this.position.y = STAND_PLAYER_HEIGTH / 2;
    scene.add(this);

    document.addEventListener("keydown", (e) => {
      switch (e.code) {
        case "KeyW": {
          this.jump();
          break;
        }
        case "KeyS": {
          this.roll()
          break;
        }
        case "KeyD": {
          break;
        }
        case "KeyA": {
          break;
        }
      }
    });
  }

  animate(timeElapsedSinceLastFrame) {
    if (this.position.y <= STAND_PLAYER_HEIGTH / 2) {
      this.position.y = STAND_PLAYER_HEIGTH / 2;
      this.velocity = 0;
      this.canJump = true;
    } else {
      this.velocity -= GRAVITY * timeElapsedSinceLastFrame;
      this.position.y += this.velocity * timeElapsedSinceLastFrame;
    }
  }

  jump() {
    if (this.canJump) {
      this.position.y += 0.1;
      this.canJump ? (this.velocity += 8) : null;
      this.canJump = false;
    }
  }

  roll() {
    
  }

}
