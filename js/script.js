// ==========================================
// 3D МОДЕЛЬ - THREE.JS С ORBIT CONTROLS
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    
    const container = document.getElementById('canvas-container');
    const modelZone = document.getElementById('model-zone');
    const overlay = document.getElementById('model-overlay');
    
    if (!container) return;

    // 1. СЦЕНА
    const scene = new THREE.Scene();

    // 2. КАМЕРА (Привязываем к размеру контейнера)
    const camera = new THREE.PerspectiveCamera(
        45,
        container.clientWidth / container.clientHeight,
        0.1,
        1000
    );
    camera.position.set(0, 0, 5); 

    // 3. РЕНДЕРЕР
    const renderer = new THREE.WebGLRenderer({ 
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    container.appendChild(renderer.domElement);

    // 4. ORBIT CONTROLS
    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enableZoom = true;        // Включаем зум
    controls.enablePan = false;        // Отключаем перемещение (панорамирование)
    controls.autoRotate = true;        // Включаем авто-вращение
    controls.autoRotateSpeed = 1.5;    // Скорость
    controls.zoomSpeed = 0.8;
    controls.minDistance = 2;
    controls.maxDistance = 10;

    // 5. ЗАГРУЗКА МОДЕЛИ
    const modelGroup = new THREE.Group();
    scene.add(modelGroup);

    const loader = new THREE.GLTFLoader();
    loader.load(
        'models/notebook.glb',
        function (gltf) {
            const model = gltf.scene;
            // Масштаб и позиция
            model.scale.set(1.5, 1.5, 1.5); 
            model.position.set(0, -0.5, 0);
            modelGroup.add(model);
            console.log('✅ Модель загружена!');
        },
        function (xhr) {
            console.log((xhr.loaded / xhr.total * 100) + '% загружено');
        },
        function (error) {
            console.error('Ошибка:', error);
        }
    );

    // 6. СВЕТ
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1);
    dirLight.position.set(5, 5, 5);
    scene.add(dirLight);
    
    // Цветной свет для атмосферы
    const pointLight = new THREE.PointLight(0x610323, 2, 50);
    pointLight.position.set(-5, 3, 5);
    scene.add(pointLight);

    // 7. АНИМАЦИЯ
    function animate() {
        requestAnimationFrame(animate);
        controls.update();
        renderer.render(scene, camera);
    }
    animate();

    // 8. ВЗАИМОДЕЙСТВИЕ (Стоп/Старт при наведении)
    modelZone.addEventListener('mouseenter', () => {
        controls.autoRotate = false; // Остановка
        overlay.classList.add('visible'); // Показываем кнопку
    });

    modelZone.addEventListener('mouseleave', () => {
        controls.autoRotate = true; // Продолжение
        overlay.classList.remove('visible'); // Скрываем кнопку
    });

    // 9. АДАПТИВ (При изменении окна)
    window.addEventListener('resize', () => {
        const width = container.clientWidth;
        const height = container.clientHeight;
        
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
    });
});