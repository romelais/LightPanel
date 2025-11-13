// --- 1. CONFIGURACIÓN INICIAL DE LA ESCENA ---

// Obtener el contenedor HTML
const container = document.getElementById('contenedor3d');
const width = container.clientWidth;
const height = container.clientHeight;

// 1. Escena
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xdddddd); // Color de fondo gris claro

// 2. Cámara
const camera = new THREE.PerspectiveCamera(
    75, // Campo de visión
    width / height, // Relación de aspecto
    0.1, // Plano cercano
    1000 // Plano lejano
);
camera.position.set(0, 5, 10); // Posición inicial de la cámara

// 3. Renderizador (WebGL)
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(width, height);
container.appendChild(renderer.domElement);

// 4. Luces
// Luz ambiental (iluminación suave general)
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

// Luz direccional (simula la luz solar)
const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(5, 10, 7.5);
scene.add(directionalLight);


// --- 2. CONTROLES Y MANEJO DE VENTANA ---

// 5. Controles de Órbita (para rotar la escena con el ratón/mouse)
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; // Para un movimiento más suave
controls.dampingFactor = 0.05;

// Manejar el redimensionamiento de la ventana
window.addEventListener('resize', onWindowResize, false);

function onWindowResize() {
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
}


// --- 3. CARGA DEL MODELO 3D ---

const loader = new THREE.GLTFLoader();

// ** IMPORTANTE: Asegúrate que el nombre y la ruta son correctos **
loader.load(
    "The3DPeriodicTable.glb", // RUTA DE TU MODELO
    function (gltf) {
        // Modelo cargado exitosamente
        const model = gltf.scene;
        scene.add(model);
        
        console.log('Modelo 3D cargado correctamente.');
        // Opcional: Centrar el modelo si está muy lejos
        // model.position.set(0, 0, 0); 
    },
    // Función de progreso (opcional)
    undefined,
    // Función de error
    function (error) {
        console.error('Error al cargar el modelo 3D:', error);
    }
);


// --- 4. CICLO DE ANIMACIÓN ---

// Esta función se llama repetidamente para dibujar la escena
function animate() {
    requestAnimationFrame(animate);

    // Actualiza los controles (necesario si enableDamping = true)
    controls.update(); 

    renderer.render(scene, camera);
}

// Iniciar el ciclo de animación
animate();