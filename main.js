// Scene
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.z = 4;

// Renderer
const renderer = new THREE.WebGLRenderer({
    canvas: document.getElementById("earthCanvas"),
    antialias: true
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

// Earth Geometry
const geometry = new THREE.SphereGeometry(1.5, 64, 64);

// Earth Texture
const textureLoader = new THREE.TextureLoader();
const earthTexture = textureLoader.load(
    "https://raw.githubusercontent.com/rajpatel123/earthtextures/main/earth.jpg"
);

// Material
const material = new THREE.MeshStandardMaterial({
    map: earthTexture
});

// Earth Mesh
const earth = new THREE.Mesh(geometry, material);
scene.add(earth);

// Light
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(5, 3, 5);
scene.add(directionalLight);

// Controls
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableZoom = true;
controls.enableDamping = true;

// Animation Loop
function animate() {
    requestAnimationFrame(animate);
    earth.rotation.y += 0.0015; // auto rotate
    controls.update();
    renderer.render(scene, camera);
}

animate();

// Resize
window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
