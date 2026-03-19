import { SPEED, MAP_START, LINE_WIDTH, MAP_END } from "./config.js";
import GroundTile from "./GroundTile.js";

export default class GroundLine {
  constructor(scene, assets, place) {
    this.scene = scene
    this.assets = assets;
    this.place = place;
    this.tiles = [new GroundTile(scene, assets, place)];
  }

  groundSlide(timeElapsedSinceLastFrame, scene) {
    this.tiles.forEach((tile) => {
      tile.position.z -= SPEED * timeElapsedSinceLastFrame;
    });

    const lastTile = this.tiles[this.tiles.length - 1];
    if (lastTile.position.z <= MAP_END - LINE_WIDTH + 0.01) {
      this.tiles.push(new GroundTile(this.scene, this.assets, this.place));
    }

    this.tiles = this.tiles.filter(tile => {
      if (tile.position.z <= MAP_START) {
        scene.remove(tile)
        return false
      }
      return true
    })
  }
}
