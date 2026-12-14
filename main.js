import * as THREE from './node_modules/three/';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import './style.css'
import { OrbitControls } from 'three/examples/jsm/Addons.js';

const loader = new GLTFLoader();
const raycasterObject = [];

loader.load(`${import.meta.env.BASE_URL}models/PortoRoom.glb`, function(gltf){
    // Note to self: Please don't forget to remove or comment this traversing function
    gltf.scene.traverse((child)=>{
        if(child.isMesh){
            console.log(child.name, child.geometry);
        }
    });

    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene;
    scene.background = new THREE.Color(0x0e0e0e);
    scene.add(gltf.scene);
    // const mesh = gltf.scene.getObjectByName('');

    const light = new THREE.PointLight(0xffffff, 15);
    light.position.set(-3, 9, -3)
    scene.add(light);    

    const camera = new THREE.PerspectiveCamera(50, innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(-0.4805007840271017, 4.08155560579713, -3.085476193665995);
    camera.rotation.set(0, -4.7, 0);
    scene.add(camera);

    console.log(camera.position);

    /*
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.update();

    controls.addEventListener( "change", event => {  
    console.log( controls.object.position ); 
    }) 
    */

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    function onPointerMove(event){
        pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
        pointer.y = (event.clientY / window.innerHeight) * 2 + 1;
    }

    function animate(){
        requestAnimationFrame(animate);

        raycaster.setFromCamera(pointer, camera);

        const intersects = raycaster.intersectObjects(scene.children);

        for(let i = 0; i < intersects.length; i++){
            intersects[i].object.material.color.set(0xff0000)
        }

        if(intersects.length > 0){
            document.body.style.cursor = "pointer"
        }

        // controls.update();
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        }); 
        renderer.render(scene, camera);

    }

    document.body.appendChild(renderer.domElement);
    animate();
}, undefined, function(error){
    console.error(error);
})

