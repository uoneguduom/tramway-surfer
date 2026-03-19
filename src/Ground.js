import { LINE_WIDTH, MAP_WIDTH } from "./config";
import GroundLine from "./GroundLine";

export default class Ground {
  constructor(scene, assets) {
    this.lines = [];
    for (let line = Math.floor(-MAP_WIDTH/2) + 1; line <= Math.floor(MAP_WIDTH/2); line++) {
        this.lines.push(new GroundLine(scene, assets, LINE_WIDTH * line))
    }
    
  }

  animate(timeElapsedSinceLastFrame, scene) {

    this.lines.forEach(line => {
        line.groundSlide(timeElapsedSinceLastFrame, scene);

    })
  }
}
