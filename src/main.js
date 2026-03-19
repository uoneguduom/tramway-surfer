import * as THREE from "three";
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import DevCamera from './DevCamera'
import Ground from "./Ground.js"
import Player from "./Player.js";

const gltfLoader = new GLTFLoader()
const textureLoader = new THREE.TextureLoader()

async function loadAssets() {
  return {
    rails: await textureLoader.loadAsync("/assets/sprites/rails.png")
  }
}
const assets = await loadAssets()

// Create scene, camera, and renderer

const scene = new THREE.Scene();

const renderer = new THREE.WebGLRenderer({antialias: true});
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement); // On ajoute l'élément DOM du renderer à la page HTML

const axesHelper = new THREE.AxesHelper( 5 );
scene.add( axesHelper );

const devCamera = new DevCamera(renderer)

const ground = new Ground(scene, assets)
const player = new Player(scene)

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
  player.animate(timeElapsedSinceLastFrame)

  devCamera.controls.update();
  renderer.render(scene, devCamera.camera); // Render the scene
}

// Ask the browser to call the animate function every frame
renderer.setAnimationLoop(animate);
