import * as THREE from "three";
import {
  PLAYER_WIDTH,
  STAND_PLAYER_HEIGTH,
  GRAVITY,
  ROLLING_PLAYER_HEIGTH,
  ROLL_TIME,
  LINE_WIDTH,
  MAP_WIDTH,
  SPEED,
  Y_VELOCITY,
} from "./config";

export default class Player extends THREE.Object3D {
  constructor(scene) {
    super();
    this.scene = scene;
    this.isJumping = false;
    this.isRolling = false;
    this.velocityY = 0;
    this.velocityX = 0;

    const geometry = new THREE.BoxGeometry(
      PLAYER_WIDTH,
      STAND_PLAYER_HEIGTH,
      PLAYER_WIDTH,
    );
    const material = new THREE.MeshStandardMaterial({
      color: "rgb(235, 64, 52)",
    });
    this.mesh = new THREE.Mesh(geometry, material);
    this.add(this.mesh);
    this.position.y = STAND_PLAYER_HEIGTH / 2;
    scene.add(this);

    document.addEventListener("keydown", (e) => {
      switch (e.code) {
        case "KeyW": {
          this.jump();
          break;
        }
        case "KeyS": {
          this.roll();
          break;
        }
        case "KeyD": {
          this.strafe(-1);
          break;
        }
        case "KeyA": {
          this.strafe(1);
          break;
        }
      }
    });
  }

  
  run() {
    this.mesh.geometry.dispose();
    this.mesh.geometry = new THREE.BoxGeometry(
      PLAYER_WIDTH,
      STAND_PLAYER_HEIGTH,
      PLAYER_WIDTH,
    );
    this.mesh.position.y = 0;
    this.isRolling = false;
  }

  jump() {
    if (!this.isJumping) {
      this.position.y += 0.1;
      this.velocityY += Y_VELOCITY;
      this.isJumping = true;
      if (this.isRolling) {
        this.run();
      }
    }
  }

  roll() {
    if (!this.isRolling) {
      this.isRollingSince = Date.now();
      this.mesh.geometry.dispose();
      this.mesh.geometry = new THREE.BoxGeometry(
        PLAYER_WIDTH,
        ROLLING_PLAYER_HEIGTH,
        PLAYER_WIDTH,
      );
      this.mesh.position.y = -ROLLING_PLAYER_HEIGTH / 2;
      this.isRolling = true;
      this.velocityY -=  Y_VELOCITY;
    }
  }

  strafe(direction) {
    this.velocityX = 0;
    this.velocityX += direction * 20;
  }

  animate(timeElapsedSinceLastFrame) {
    if (this.position.y <= STAND_PLAYER_HEIGTH / 2) {
      this.position.y = STAND_PLAYER_HEIGTH / 2;
      this.velocityY = 0;
      this.isJumping = false;
    } else {
      this.velocityY -= GRAVITY * timeElapsedSinceLastFrame;
      this.position.y += this.velocityY * timeElapsedSinceLastFrame;
    }
  
    this.position.x += this.velocityX * timeElapsedSinceLastFrame;
    if (
      this.isRolling &&
      Date.now() - this.isRollingSince >= ROLL_TIME * 1000
    ) {
      this.run();
    }
  
    this.points = [];
    for (
      let point = Math.floor(-MAP_WIDTH / 2) + 1;
      point <= Math.floor(MAP_WIDTH / 2);
      point++
    ) {
      if (Math.abs(this.position.x - point * LINE_WIDTH) < 0.1) {
        this.velocityX = 0
      }
    };
    if (this.position.x <= -MAP_WIDTH*LINE_WIDTH/2 + PLAYER_WIDTH/2) {
      this.velocityX = 0;
      this.velocityX += 10;
    }
    if (this.position.x >= MAP_WIDTH*LINE_WIDTH/2 - PLAYER_WIDTH/2) {
      this.velocityX = 0;
      this.velocityX += -10;
    }
  }
}
