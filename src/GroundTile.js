import * as THREE from "three";
import {LINE_WIDTH, MAP_END} from "./config.js"

export default class GroundTile extends THREE.Object3D{
  constructor(scene, assets, x) {
    super();
    const geometry = new THREE.PlaneGeometry(LINE_WIDTH, LINE_WIDTH);
    const materials = new THREE.MeshStandardMaterial({ map: assets.rails });
    const mesh = new THREE.Mesh(geometry, materials);
    mesh.rotation.x = -Math.PI / 2;
    this.position.z = MAP_END;
    this.position.x = x;
    this.add(mesh);
    scene.add(this);
  }
}
