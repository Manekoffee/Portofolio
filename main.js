import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import './style.css'
import { OrbitControls } from 'three/examples/jsm/Addons.js';

const loader = new GLTFLoader();
const raycasterObject = [];

loader.load(`${import.meta.env.BASE_URL}models/PortoRoom.glb`, function(gltf){
    // Note to self: Please don't forget to remove or comment this traversing function
    gltf.scene.traverse((child)=>{
        if(child.isMesh){
            console.log(child.name);
        }

        if(['YT_Clickable', 'Insta_Clickable', 'GitHub_Clickable', 'Itch_Clickable', 'Cube002_1'].includes(child.name)){
            raycasterObject.push(child);
        }
    });

    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    let scene = new THREE.Scene;
    scene.background = new THREE.Color(0x0e0e0e);
    scene.add(gltf.scene);

    const light = new THREE.PointLight(0xffffff, 15);
    light.position.set(-3, 9, -3)
    scene.add(light);    

    let details = navigator.userAgent;
    let regexp = /android|iphone|kindle|ipad/i;
    let isMobileDevice = regexp.test(details);

    let camera = new THREE.PerspectiveCamera(50, innerWidth / window.innerHeight, 0.1, 1000);
    if(isMobileDevice){
        camera.position.set(3.4805007840271017, 3.88155560579713, -3.085476193665995);
    }
    else{
        camera.position.set(-0.4805007840271017, 4.08155560579713, -3.085476193665995);
    }
    camera.rotation.set(0, -4.7, 0);
    scene.add(camera);

    const cameraRotation = {
        x: camera.rotation.x,
        y: camera.rotation.y
    };

    let targetRotationY = cameraRotation.y;

    const panStrength = 0.035;
    const smoothing = 0.03;

    console.log(camera.position);

    /*
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.update();

    controls.addEventListener( "change", event => {  
    console.log( controls.object.position ); 
    }) 
    */

    const page3D = document.getElementById('page-3d');
    const page2D = document.getElementById('page-2d');

    function onPageSwitch(page){
        if(page == '2d'){
            disposeEverything();
            page3D.style.display = 'none';
            page2D.style.display = 'block';
        }
    }

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    let hoveredMesh = null;

    const highlightMaterial = new THREE.MeshStandardMaterial({
        color: 0x00ffff, emissive: 0x00ffff, emissiveIntensity: 0.5
    });

    const originalMaterials = new Map();

    raycasterObject.forEach(mesh => {
        originalMaterials.set(mesh, mesh.material);
    });

    function onMouseMove(event){
        mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
        targetRotationY = cameraRotation.y - mouse.x * panStrength;

        raycaster.setFromCamera(mouse, camera);

        const intersects = raycaster.intersectObjects(raycasterObject, false);

        const newHoveredMesh = intersects.length ? intersects[0].object : null;

        if(hoveredMesh !== newHoveredMesh){
            if(hoveredMesh){
                hoveredMesh.material = originalMaterials.get(hoveredMesh);
            }
            if(newHoveredMesh){
                newHoveredMesh.material = highlightMaterial;
            }
            hoveredMesh = newHoveredMesh;
        }
        document.body.style.cursor = hoveredMesh ? 'pointer' : 'default';
    }

    function onClick(event){
        if(!hoveredMesh){
            return;
        }

        const urlsAvailable = {
            YT_Clickable: 'https://youtube.com/@necofen',
            Insta_Clickable: 'https://www.linkedin.com/in/rubben-natanael-3304b4326',
            GitHub_Clickable: 'https://github.com/Manekoffee',
            Itch_Clickable: 'https://necofen.itch.io/'
        };

        const realPage = {
            Cube002_1: () => onPageSwitch('2d')
        };

        const urlClick = urlsAvailable[hoveredMesh.name];
        const zoomClick = realPage[hoveredMesh.name];

        if(urlClick){
            window.open(urlClick, '_blank', 'noreferrer');
        }

        if(zoomClick){
            zoomClick();
            document.getElementById('reload-the-page').addEventListener('click', () => {
                location.reload();
                const panel = document.querySelector('.first-border-text-panel');
                if(panel && window.innerWidth <= 768){
                    const scale = (window.innerWidth * 0.96) / 1200;
                    panel.style.zoom = scale;
                }
                else if(panel){
                    panel.style.zoom = 1;
                }
            });
            disposeEverything();
        }
    }

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('click', onClick);

    function disposeEverything(){
        cancelAnimationFrame(animationID);
        renderer.clear();

        document.body.style.cursor = 'default';

        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('click', onClick);

        scene.traverse((child) =>{
            if(child.mesh){
                child.mesh.dispose();
            }
            if(child.material){
                const mats = Array.isArray(child.material) ? child.material : [child.material];
                mats.forEach((m) => {
                    m.map?.dispose(); m.dispose();
                })
            }
        })

        scene.clear();
        scene = null;
        camera = null;
        renderer.dispose();
        renderer.domElement.remove();
        return;
    }

    let animationID;

    function animate(){
        camera.rotation.y = THREE.MathUtils.lerp(camera.rotation.y, targetRotationY, smoothing);    
        // controls.update();  

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);

            const panel = document.querySelector('.first-border-text-panel');
            if(panel && window.innerWidth <= 768){
                const scale = (window.innerWidth * 0.96) / 1200;
                panel.style.zoom = scale;
            }
            else if(panel){
                panel.style.zoom = 1;
            }
        }); 

        animationID = requestAnimationFrame(animate);

        renderer.render(scene, camera);
    };

    document.body.appendChild(renderer.domElement);
    animate();
}, undefined, function(error){
    console.error(error);
    });

