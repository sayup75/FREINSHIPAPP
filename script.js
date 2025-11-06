// Scene setup
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xf0f0f0);

// Camera setup
const container = document.getElementById('canvas-container');
const camera = new THREE.PerspectiveCamera(
    45,
    container.clientWidth / container.clientHeight,
    0.1,
    1000
);
camera.position.set(300, 200, 300);
camera.lookAt(0, 0, 0);

// Renderer setup
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(200, 300, 200);
directionalLight.castShadow = true;
directionalLight.shadow.mapSize.width = 2048;
directionalLight.shadow.mapSize.height = 2048;
directionalLight.shadow.camera.near = 0.5;
directionalLight.shadow.camera.far = 1000;
directionalLight.shadow.camera.left = -300;
directionalLight.shadow.camera.right = 300;
directionalLight.shadow.camera.top = 300;
directionalLight.shadow.camera.bottom = -300;
scene.add(directionalLight);

const spotLight = new THREE.SpotLight(0xffffff, 0.5);
spotLight.position.set(-200, 250, -200);
spotLight.castShadow = true;
scene.add(spotLight);

// Create Bar Table (260cm length)
function createBarTable() {
    const barTable = new THREE.Group();
    
    // Dimensions (in cm, scaled to Three.js units)
    const tableLength = 260;
    const tableWidth = 60;
    const tableThickness = 5;
    const tableHeight = 105;
    const legWidth = 8;
    const legHeight = tableHeight - tableThickness;
    
    // Table top material - wood texture
    const topMaterial = new THREE.MeshStandardMaterial({
        color: 0x8B4513,
        roughness: 0.4,
        metalness: 0.1
    });
    
    // Table top
    const topGeometry = new THREE.BoxGeometry(tableLength, tableThickness, tableWidth);
    const tableTop = new THREE.Mesh(topGeometry, topMaterial);
    tableTop.position.y = tableHeight - tableThickness / 2;
    tableTop.castShadow = true;
    tableTop.receiveShadow = true;
    barTable.add(tableTop);
    
    // Edge trim for table top
    const edgeMaterial = new THREE.MeshStandardMaterial({
        color: 0x654321,
        roughness: 0.3,
        metalness: 0.2
    });
    
    const edgeThickness = 1;
    const edgeHeight = 3;
    
    // Front edge
    const frontEdge = new THREE.Mesh(
        new THREE.BoxGeometry(tableLength, edgeHeight, edgeThickness),
        edgeMaterial
    );
    frontEdge.position.set(0, tableHeight + edgeHeight / 2 - tableThickness / 2, tableWidth / 2);
    frontEdge.castShadow = true;
    barTable.add(frontEdge);
    
    // Back edge
    const backEdge = new THREE.Mesh(
        new THREE.BoxGeometry(tableLength, edgeHeight, edgeThickness),
        edgeMaterial
    );
    backEdge.position.set(0, tableHeight + edgeHeight / 2 - tableThickness / 2, -tableWidth / 2);
    backEdge.castShadow = true;
    barTable.add(backEdge);
    
    // Leg material
    const legMaterial = new THREE.MeshStandardMaterial({
        color: 0x654321,
        roughness: 0.5,
        metalness: 0.1
    });
    
    // Legs positions
    const legPositions = [
        { x: tableLength / 2 - 20, z: tableWidth / 2 - 10 },
        { x: tableLength / 2 - 20, z: -tableWidth / 2 + 10 },
        { x: -tableLength / 2 + 20, z: tableWidth / 2 - 10 },
        { x: -tableLength / 2 + 20, z: -tableWidth / 2 + 10 }
    ];
    
    // Create legs
    legPositions.forEach(pos => {
        const legGeometry = new THREE.BoxGeometry(legWidth, legHeight, legWidth);
        const leg = new THREE.Mesh(legGeometry, legMaterial);
        leg.position.set(pos.x, legHeight / 2, pos.z);
        leg.castShadow = true;
        leg.receiveShadow = true;
        barTable.add(leg);
    });
    
    // Footrest bar (horizontal support)
    const footrestHeight = 25;
    const footrestMaterial = new THREE.MeshStandardMaterial({
        color: 0x654321,
        roughness: 0.5,
        metalness: 0.2
    });
    
    // Long footrest bars
    const footrestLong = new THREE.Mesh(
        new THREE.BoxGeometry(tableLength - 40, 4, 4),
        footrestMaterial
    );
    footrestLong.position.set(0, footrestHeight, tableWidth / 2 - 10);
    footrestLong.castShadow = true;
    barTable.add(footrestLong);
    
    const footrestLong2 = new THREE.Mesh(
        new THREE.BoxGeometry(tableLength - 40, 4, 4),
        footrestMaterial
    );
    footrestLong2.position.set(0, footrestHeight, -tableWidth / 2 + 10);
    footrestLong2.castShadow = true;
    barTable.add(footrestLong2);
    
    // Short footrest bars
    const footrestShort = new THREE.Mesh(
        new THREE.BoxGeometry(4, 4, tableWidth - 20),
        footrestMaterial
    );
    footrestShort.position.set(tableLength / 2 - 20, footrestHeight, 0);
    footrestShort.castShadow = true;
    barTable.add(footrestShort);
    
    const footrestShort2 = new THREE.Mesh(
        new THREE.BoxGeometry(4, 4, tableWidth - 20),
        footrestMaterial
    );
    footrestShort2.position.set(-tableLength / 2 + 20, footrestHeight, 0);
    footrestShort2.castShadow = true;
    barTable.add(footrestShort2);
    
    return barTable;
}

// Add bar table to scene
const barTable = createBarTable();
scene.add(barTable);

// Add floor
const floorGeometry = new THREE.PlaneGeometry(600, 600);
const floorMaterial = new THREE.MeshStandardMaterial({
    color: 0xe0e0e0,
    roughness: 0.8,
    metalness: 0.2
});
const floor = new THREE.Mesh(floorGeometry, floorMaterial);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -1;
floor.receiveShadow = true;
scene.add(floor);

// Add grid helper for scale reference
const gridHelper = new THREE.GridHelper(600, 60, 0xcccccc, 0xeeeeee);
gridHelper.position.y = 0;
scene.add(gridHelper);

// Mouse controls
let isDragging = false;
let previousMousePosition = { x: 0, y: 0 };
let rotation = { x: 0, y: 0 };

container.addEventListener('mousedown', (e) => {
    isDragging = true;
    previousMousePosition = { x: e.clientX, y: e.clientY };
});

container.addEventListener('mousemove', (e) => {
    if (isDragging) {
        const deltaX = e.clientX - previousMousePosition.x;
        const deltaY = e.clientY - previousMousePosition.y;
        
        rotation.y += deltaX * 0.005;
        rotation.x += deltaY * 0.005;
        
        rotation.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, rotation.x));
        
        previousMousePosition = { x: e.clientX, y: e.clientY };
    }
});

container.addEventListener('mouseup', () => {
    isDragging = false;
});

container.addEventListener('mouseleave', () => {
    isDragging = false;
});

// Zoom with mouse wheel
container.addEventListener('wheel', (e) => {
    e.preventDefault();
    const zoomSpeed = 0.1;
    const distance = camera.position.length();
    const newDistance = distance + (e.deltaY > 0 ? 20 : -20);
    
    if (newDistance > 100 && newDistance < 800) {
        const factor = newDistance / distance;
        camera.position.multiplyScalar(factor);
    }
});

// Touch controls for mobile
let touchStartDistance = 0;

container.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
        isDragging = true;
        previousMousePosition = {
            x: e.touches[0].clientX,
            y: e.touches[0].clientY
        };
    } else if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        touchStartDistance = Math.sqrt(dx * dx + dy * dy);
    }
});

container.addEventListener('touchmove', (e) => {
    e.preventDefault();
    
    if (e.touches.length === 1 && isDragging) {
        const deltaX = e.touches[0].clientX - previousMousePosition.x;
        const deltaY = e.touches[0].clientY - previousMousePosition.y;
        
        rotation.y += deltaX * 0.005;
        rotation.x += deltaY * 0.005;
        
        rotation.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, rotation.x));
        
        previousMousePosition = {
            x: e.touches[0].clientX,
            y: e.touches[0].clientY
        };
    } else if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        const delta = distance - touchStartDistance;
        const currentDistance = camera.position.length();
        const newDistance = currentDistance - delta * 0.5;
        
        if (newDistance > 100 && newDistance < 800) {
            const factor = newDistance / currentDistance;
            camera.position.multiplyScalar(factor);
        }
        
        touchStartDistance = distance;
    }
});

container.addEventListener('touchend', () => {
    isDragging = false;
});

// Handle window resize
window.addEventListener('resize', () => {
    const width = container.clientWidth;
    const height = container.clientHeight;
    
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    
    renderer.setSize(width, height);
});

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    
    // Update camera position based on rotation
    const radius = 400;
    const targetY = 52;
    
    camera.position.x = radius * Math.sin(rotation.y) * Math.cos(rotation.x);
    camera.position.y = radius * Math.sin(rotation.x) + 150;
    camera.position.z = radius * Math.cos(rotation.y) * Math.cos(rotation.x);
    camera.lookAt(0, targetY, 0);
    
    renderer.render(scene, camera);
}

animate();
