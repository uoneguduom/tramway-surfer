import * as THREE from "three";
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import DevCamera from './DevCamera'
import Ground from "./Ground.js"

// Create scene, camera, and renderer
const scene = new THREE.Scene();

const axesHelper = new THREE.AxesHelper( 5 );
scene.add( axesHelper );


const loader = new GLTFLoader();
const toyota = await loader.loadAsync("/assets/3d/Toyota.glb");
scene.add(toyota.scene);

toyota.scene.scale.set(0.5, 0.5, 0.5);
toyota.scene.position.set(0, 0, 0);
toyota.scene.rotation.y = Math.PI;
toyota.scene.setRotationFromQuaternion.x = 100

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement); // On ajoute l'élément DOM du renderer à la page HTML

const devCamera = new DevCamera(renderer)


// Create a cube
const geometry = new THREE.BoxGeometry(1, 1, 1); // Create the geometry of the cube
const material = new THREE.MeshStandardMaterial({ color: 0x00ff00 }); // Create the material of the cube
const cube = new THREE.Mesh(geometry, material); // Create the object of the cube with the geometry and material
scene.add(cube); // Add cube to the scene

const ground = new Ground(scene)

// Create a Sphere
const sphereGeometry = new THREE.SphereGeometry(1, 20, 20)
const sphereMaterial = new THREE.MeshStandardMaterial({ color : 0xffff00})
const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial)

// Create a cylinder
const tubeGeometry = new THREE.CylinderGeometry(0, 2, 1, undefined, undefined, false)
const tubeGeometry2 = new THREE.CylinderGeometry(0, 1, 2)
const tubeMaterial = new THREE.MeshStandardMaterial({color : 0xffff00 })
const tube = new THREE.Mesh(tubeGeometry, tubeMaterial)
const tube2 = new THREE.Mesh(tubeGeometry2, tubeMaterial)

tube.position.z = -2
tube.position.y = 0.8
sphere.position.y = 0
sphere.position.z = -2
cube.position.x = 0; // Set the position of the cube
tube2.position.z = -2
tube2.position.y = 1.6

const witch = new THREE.Object3D();
witch.add(sphere)
witch.add(tube)
witch.add(tube2)

scene.add(witch)


// Create a light
const light = new THREE.DirectionalLight(0xffffff, 5); // Create the light
light.position.set(1, 2, 10);// Set the position of the light
scene.add(light); // Add the light to the scene

const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);


let lastFrameTime = 0;

let witchSpeedX = 0
let witchSpeedY = 0

let cameraSpeedX = 0
let cameraSpeedY = 0
let cameraSpeedZ = 0
let isCamFocus = false
const cameraButton = document.querySelector(".camera-button")

cameraButton.addEventListener("click", (e) => {
  isCamFocus ? isCamFocus = false : isCamFocus = true
})

  document.addEventListener("keydown", (e) => {
    switch (e.code) {
      case "KeyD": {  
        isCamFocus ? cameraSpeedX = 0.1 : witchSpeedX = 0.1
        console.log("right")
        break
      }
      case "KeyA": {
        isCamFocus ? cameraSpeedX = -0.1 : witchSpeedX = -0.1
        break
      }
      case "KeyW": {
        isCamFocus ? cameraSpeedY = 0.1 : witchSpeedY = 0.1
        break
      }
      case "KeyS": {
        isCamFocus ? cameraSpeedY = -0.1 : witchSpeedY = -0.1
        break
      }
    }
  })
  document.addEventListener("keyup", (e) => {
    switch (e.code) {
      case "KeyD": {
        witchSpeedX = 0
        cameraSpeedX = 0
        break
      }
      case "KeyA": {
        witchSpeedX = 0
        cameraSpeedX = 0
        break
      }
      case "KeyW": {
        witchSpeedY = 0
        cameraSpeedY = 0
        break
      }
      case "KeyS": {
        witchSpeedY = 0
        cameraSpeedY = 0
        break
      }
    }
  })

// Animation loop, executed every frame
function animate(timeElapsedSinceBeginning) {
  // Check how much time has passed since the last frame
  const timeElapsedSinceLastFrame = (timeElapsedSinceBeginning - lastFrameTime) / 1000; // Convert to seconds
  lastFrameTime = timeElapsedSinceBeginning;

  cube.position.x += 0.4 * timeElapsedSinceLastFrame; // Move cube in the x direction
  cube.rotation.y += 0.4 * timeElapsedSinceLastFrame; // Rotate cube in the y axis

  if(cube.position.x > 4) cube.position.x = -4; // Reset cube position if it goes beyond the screen


  toyota.scene.position.x += witchSpeedX
  toyota.scene.position.y += witchSpeedY
  devCamera.controls.update();
  renderer.render(scene, devCamera.camera); // Render the scene
}

// Ask the browser to call the animate function every frame
renderer.setAnimationLoop(animate);
