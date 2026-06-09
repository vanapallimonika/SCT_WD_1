// --- 1. NAVBAR SCROLL STYLING ---
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- 2. DYNAMIC BACKGROUND & THEME CHANGER ---
const blob1 = document.getElementById('ambient-blob-1');
const blob2 = document.getElementById('ambient-blob-2');
const navLinks = document.querySelectorAll('.nav-links a');

// Color data map matching the sections
const themeColors = {
    '#home':     { color1: '#00f2fe', color2: '#4facfe' },
    '#about':    { color1: '#ff0844', color2: '#ffb199' },
    '#services': { color1: '#b1f202', color2: '#00c6ff' },
    '#contact':  { color1: '#f355da', color2: '#7000ff' }
};

// Function to handle the actual color changing sequence
function changeTheme(targetHref) {
    const theme = themeColors[targetHref];
    if (!theme) return;

    // Smoothly transform background blob colors
    blob1.style.background = theme.color1;
    blob2.style.background = theme.color2;

    // Synchronize the navbar menu "active" underline highlight
    navLinks.forEach(link => {
        if (link.getAttribute('href') === targetHref) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Shift the color of our 3D Model mesh to match
    if (material) {
        const cleanHexColor = parseInt(theme.color1.replace('#', '0x'), 16);
        material.color.setHex(cleanHexColor);
    }
}

// Listen for clicks on ALL anchor tags across the entire website
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetHref = this.getAttribute('href');
        changeTheme(targetHref);
    });
});


// --- 3. THREE.JS 3D CANVAS INITIALIZATION ---
const container = document.getElementById('canvas3d');

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 1000);
camera.position.z = 2.5;

const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
renderer.setSize(50, 50);
renderer.setPixelRatio(window.devicePixelRatio);
container.appendChild(renderer.domElement);

// Setup Geometry (Torus Knot) and Base Physics Material
const geometry = new THREE.TorusKnotGeometry(0.4, 0.12, 100, 16);
const material = new THREE.MeshPhysicalMaterial({
    color: 0x00f2fe,
    roughness: 0.1,
    metalness: 0.8,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1
});

const mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);

// Stage Illumination Ecosystem
const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0xffffff, 2, 50);
pointLight.position.set(2, 2, 2);
scene.add(pointLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(-1, 1, 1);
scene.add(directionalLight);

// Rotation Speeds Tracker
let targetRotationX = 0.01;
let targetRotationY = 0.01;

// --- 4. LOGO MOUSE-OVER INTERACTIVE SPIN ---
const logoBox = document.querySelector('.logo-container');

logoBox.addEventListener('mousemove', () => {
    targetRotationX = 0.05;
    targetRotationY = 0.05;
});

logoBox.addEventListener('mouseleave', () => {
    targetRotationX = 0.01;
    targetRotationY = 0.01;
});

// Continuous Core Render Cycle
function animate() {
    requestAnimationFrame(animate);

    mesh.rotation.x += targetRotationX;
    mesh.rotation.y += targetRotationY;

    renderer.render(scene, camera);
}

animate();