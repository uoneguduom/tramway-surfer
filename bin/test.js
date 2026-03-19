import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export default class DevCamera {
  constructor(speed, isToggled) {
    this.speed = speed;
    this.isToggled = isToggled;
    this.speedX = 0;
    this.speedY = 0;
    this.speedZ = 0;
  }

  toggleCamera() {
    const toggleButton = document.querySelector(".camera-button");
    toggleButton.addEventListener("click", (e) => {
      isToggled ? (this.isToggled = false) : (this.isToggled = true);
    });
  }

  setSpeed(speed) {
    this.speed = speed;
  }

  getSpeed() {
    return this.speed;
  }

  initializeCamera() {
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000,
    );

    const controls = new OrbitControls( camera, renderer.domElement );

  }
}
