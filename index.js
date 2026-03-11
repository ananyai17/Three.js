import * as THREE from "three";

const w = window.innerWidth;
const h = window.innerHeight;

// Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(w, h);
document.body.appendChild(renderer.domElement);

// Camera
const camera = new THREE.PerspectiveCamera(75, w / h, 0.1, 10);
camera.position.z = 2;

// Scene
const scene = new THREE.Scene();

// Geometry
const geo = new THREE.IcosahedronGeometry(1, 2);

// Colored material
const mat = new THREE.MeshStandardMaterial({
    color: 0x4fc3f7,
    flatShading: true
});

const mesh = new THREE.Mesh(geo, mat);
scene.add(mesh);

// Wireframe
const wireMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    wireframe: true
});

const wireMesh = new THREE.Mesh(geo, wireMat);
wireMesh.scale.setScalar(1.01);
scene.add(wireMesh);

// Lights
const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 1);
scene.add(hemiLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 1);
dirLight.position.set(2, 2, 2);
scene.add(dirLight);

// Mouse tracking
let mouseX = 0;
let mouseY = 0;

document.addEventListener("mousemove", (event) => {
    mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    mouseY = (event.clientY / window.innerHeight) * 2 - 1;
});

// Animation
function animate(time = 0) {
    requestAnimationFrame(animate);

    // rotate slowly
    mesh.rotation.x = time * 0.0005;
    mesh.rotation.y = time * 0.001;

    // move with mouse
    mesh.rotation.y += mouseX * 0.05;
    mesh.rotation.x += mouseY * 0.05;

    wireMesh.rotation.copy(mesh.rotation);

    renderer.render(scene, camera);
}

animate();

// Resize support
window.addEventListener("resize", () => {
    const w = window.innerWidth;
    const h = window.innerHeight;

    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
});