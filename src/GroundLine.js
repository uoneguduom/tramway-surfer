import { SPEED, MAP_START } from "./config.js";
import GroundTile from "./GroundTile.js";

export default class GroundLine {
  constructor(scene, assets, place) {
    this.groundTile = new GroundTile(scene, assets, place);
  }

  groundSlide(timeElapsedSinceLastFrame, scene) {
    this.groundTile.position.z -= SPEED * timeElapsedSinceLastFrame;

    if (this.groundTile.position.z <= MAP_START) {
      scene.remove(this.groundTile);
    }
  }
}
