// Mobile Menu Toggle
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}

// Shop Modal Functions
function openProductModal(title, price, desc, imgSrc) {
    const modalTitle = document.getElementById('modal-title');
    const modalPrice = document.getElementById('modal-price');
    const modalDesc = document.getElementById('modal-desc');
    const modalImg = document.getElementById('modal-img');
    const shopModal = document.getElementById('shop-modal');

    if (modalTitle) modalTitle.innerText = title;
    if (modalPrice) modalPrice.innerText = price;
    if (modalDesc) modalDesc.innerText = desc;
    if (modalImg) modalImg.src = imgSrc;
    if (shopModal) shopModal.classList.remove('hidden');
}

function closeProductModal() {
    const shopModal = document.getElementById('shop-modal');
    if (shopModal) shopModal.classList.add('hidden');
}

// Three.js Setup for Animated 3D Background
const container = document.getElementById('canvas-container');
if (container) {
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const particlesGroup = new THREE.Group();
    scene.add(particlesGroup);

    const geometryCount = 50;
    const geometries = [
        new THREE.IcosahedronGeometry(1.2, 0),
        new THREE.BoxGeometry(1.5, 1.5, 1.5),
        new THREE.OctahedronGeometry(1.4, 0)
    ];

    const material = new THREE.MeshStandardMaterial({
        color: 0x3b82f6,
        wireframe: true,
        roughness: 0.3,
        metalness: 0.8
    });

    const meshes = [];

    for (let i = 0; i < geometryCount; i++) {
        const randomGeo = geometries[Math.floor(Math.random() * geometries.length)];
        const mesh = new THREE.Mesh(randomGeo, material);

        mesh.position.x = (Math.random() - 0.5) * 60;
        mesh.position.y = (Math.random() - 0.5) * 60;
        mesh.position.z = (Math.random() - 0.5) * 40;

        const scale = Math.random() * 1.5 + 0.5;
        mesh.scale.set(scale, scale, scale);

        mesh.rotationSpeed = {
            x: (Math.random() - 0.5) * 0.02,
            y: (Math.random() - 0.5) * 0.02
        };

        particlesGroup.add(mesh);
        meshes.push(mesh);
    }

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x60a5fa, 3, 50);
    pointLight.position.set(10, 10, 10);
    scene.add(pointLight);

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX - window.innerWidth / 2) * 0.001;
        mouseY = (event.clientY - window.innerHeight / 2) * 0.001;
    });

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    function animate() {
        requestAnimationFrame(animate);

        targetX += (mouseX - targetX) * 0.05;
        targetY += (mouseY - targetY) * 0.05;

        particlesGroup.rotation.y = targetX * 2;
        particlesGroup.rotation.x = targetY * 2;

        meshes.forEach((mesh) => {
            mesh.rotation.x += mesh.rotationSpeed.x;
            mesh.rotation.y += mesh.rotationSpeed.y;
        });

        renderer.render(scene, camera);
    }

    animate();
}