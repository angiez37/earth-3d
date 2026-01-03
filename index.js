import * as THREE from 'three';
import { OrbitControls } from 'jsm/controls/OrbitControls.js';
import getStars from "./stars.js";

//Three.js needs 3 things to display 3D content in a browser:
window.THREE = THREE;
const w = window.innerWidth;
const h = window.innerHeight;

//1. A renderer: This is what is going to display the 3D content.
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(w, h);
document.body.appendChild(renderer.domElement);

//2. A camera: This is the point of view from which we are going to see the 3D content.
const fov = 75; //field of view
const aspect = w / h;
const near = 0.1;
const far = 1000;
const camera = new THREE.PerspectiveCamera(fov, aspect, near, far);
camera.position.z = 5; //move the camera away from the origin along the z-axis

//3. A scene: This is where we are going to add our 3D objects.
const scene = new THREE.Scene();

//**Everything above is a template for a simple Three.js scene**

//Controls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.03;

//adding 3D objects to the scene

//define earth group
const earthGroup = new THREE.Group();
earthGroup.rotation.z = -23.4 * Math.PI / 180;
scene.add(earthGroup);

//add earth object with downloaded textures
const loader = new THREE.TextureLoader();
const geo= new THREE.IcosahedronGeometry(1.5, 12);
const mat = new THREE.MeshPhongMaterial({ map: loader.load('assets/earthmap1k.jpg'), bumpMap: loader.load('assets/earthbump1k.jpg'), bumpScale: 0.05, specularMap: loader.load('assets/earthspec1k.jpg')});
const earth = new THREE.Mesh(geo, mat);
earthGroup.add(earth);

//add light texture
const lightMat = new THREE.MeshBasicMaterial({ map: loader.load('assets/earthlights1k.jpg'), blending: THREE.AdditiveBlending });
const lightMesh = new THREE.Mesh(geo, lightMat);
earthGroup.add(lightMesh);

//add clouds texture
const cloudsMat = new THREE.MeshStandardMaterial({ map: loader.load('assets/earthcloudmaptrans.jpg'), blending: THREE.AdditiveBlending, transparent: true, opacity: 0.5});
const clouds = new THREE.Mesh(geo, cloudsMat);
clouds.scale.setScalar(1.003);
earthGroup.add(clouds);

//add stars to scene
const stars = getStars({ numStars: 2000 });
scene.add(stars);

//sunlight
const sunLight = new THREE.DirectionalLight(0xfdfef6, 0.8);
sunLight.position.set(-2, 0.5, 1.5);
scene.add(sunLight);

function animate() {
    requestAnimationFrame(animate);
    earth.rotation.y += 0.003;
    lightMesh.rotation.y += 0.003;
    clouds.rotation.y += 0.004;
    stars.rotation.y -= 0.0003;
    renderer.render(scene, camera);
    //controls.update();
}
animate();