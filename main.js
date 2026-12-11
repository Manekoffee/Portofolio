import * as THREE from '/node_modules/three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/Addons.js';

const loader = new GLTFLoader();

/*
const mouse = new THREE.Vector2();
const raycaster = new THREE.Raycaster();

document.addEventListener('mousemove', mouseMoving, false);
window.addEventListener('resize')

function mouseMoving(event){
    event.preventDefault();
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
}

function windowResize(){

}

function manageRaycasterIntersection(){

}
*/

loader.load('/models/PortoRoom.glb', function(gltf){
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

    console.log(camera.position)
    
    /*
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.update();

    controls.addEventListener( "change", event => {  
    console.log( controls.object.position ); 
    }) 
    */

    function animate(){
        requestAnimationFrame(animate);
        // controls.update();
        renderer.render(scene, camera);
    }

    document.body.appendChild(renderer.domElement);
    animate();
}, undefined, function(error){
    console.error(error);
})

