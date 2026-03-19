import * as THREE from "three";
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import DevCamera from './DevCamera'
import Ground from "./Ground.js"

const gltfLoader = new GLTFLoader()
const textureLoader = new THREE.TextureLoader()

async function loadAssets() {
  return {
    rails: await textureLoader.loadAsync("/assets/sprites/rails.png")
  }
}
console.log("avant")
const assets = await loadAssets()
console.log("après")

// Create scene, camera, and renderer
const scene = new THREE.Scene();

const axesHelper = new THREE.AxesHelper( 5 );
scene.add( axesHelper );

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement); // On ajoute l'élément DOM du renderer à la page HTML

const devCamera = new DevCamera(renderer)

const ground = new Ground(scene, assets)

// Create a light
const light = new THREE.DirectionalLight(0xffffff, 5); // Create the light
light.position.set(1, 2, 10);// Set the position of the light
scene.add(light); // Add the light to the scene

const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);


let lastFrameTime = 0;

// Animation loop, executed every frame
function animate(timeElapsedSinceBeginning) {
  // Check how much time has passed since the last frame
  const timeElapsedSinceLastFrame = (timeElapsedSinceBeginning - lastFrameTime) / 1000; // Convert to seconds
  lastFrameTime = timeElapsedSinceBeginning;

  ground.animate(timeElapsedSinceLastFrame, scene)

  devCamera.controls.update();
  renderer.render(scene, devCamera.camera); // Render the scene
}

// Ask the browser to call the animate function every frame
renderer.setAnimationLoop(animate);
