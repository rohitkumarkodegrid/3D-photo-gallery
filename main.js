import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/Addons.js';
import { Easing, Tween, update as updateTween} from 'tween';

const images = [
    "socrates.jpeg",
    "greek.jpeg",
    "robohuman.jpeg",
    "dark.jpeg",
    "daniel.jpeg",
    "skyeye.jpeg",
    "warrior.jpeg"
]

const titles = [
    "socrates",
    "greek structure",
    "robot and a human",
    "dark death",
    "daniel and lions",
    "eye of sky",
    "knight on flowers"
]

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );
camera.position.z = -1.3
const textureLoader = new THREE.TextureLoader();
const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );
renderer.setAnimationLoop( animate );
document.body.appendChild( renderer.domElement );

const rootNode = new THREE.Object3D();
scene.add(rootNode)

    const leftArrowTexture  = textureLoader.load('previous.png')
    const rightArrowTexture  = textureLoader.load('next.png')


let count = 7;
for(let i = 0; i<count; i++){
    const texture  = textureLoader.load(images[i])
    texture.colorSpace = THREE.SRGBColorSpace;
    const baseNode = new THREE.Object3D();
    baseNode.rotation.y = i*(2* Math.PI / count)
    rootNode.add(baseNode)
    
    const border = new THREE.Mesh(
        new THREE.BoxGeometry(3.2,2.2,0.09),
        new THREE.MeshStandardMaterial({color:0x202020})
    )
        border.name = `border_${i}`

    border.position.z = -4.5;
    baseNode.add(border)
    const artwork = new THREE.Mesh(
        new THREE.BoxGeometry(3,2,0.1),
        new THREE.MeshStandardMaterial({map: texture})
    )
    artwork.name = `Art_${i}`
    artwork.position.z = -4.5;
    baseNode.add(artwork)

    const leftArrow = new THREE.Mesh(
        new THREE.BoxGeometry(0.3,0.3,0.01),
        new THREE.MeshStandardMaterial({map: leftArrowTexture,
            transparent:true
        })
    )

    leftArrow.userData=(i === count -1)?0:(i+1);
            leftArrow.name = `leftArrow`

leftArrow.position.set(-1.8,0,-4.5)
baseNode.add(leftArrow)
  

const rightArrow = new THREE.Mesh(
        new THREE.BoxGeometry(0.3,0.3,0.01),
        new THREE.MeshStandardMaterial({map: rightArrowTexture,
            transparent:true
        })
    )
    rightArrow.userData=(i === 0)?count-1:(i-1);
            rightArrow.name = `rightArrow`

rightArrow.position.set(1.8,0,-4.5)
baseNode.add(rightArrow)
}

const spotLight = new THREE.SpotLight(0xffffff, 200,10,0.65,1);
spotLight.position.set(0,5,0)
spotLight.target.position.set(0,1,-5)
scene.add(spotLight)
scene.add(spotLight.target)

const mirror = new Reflector(
    new THREE.CircleGeometry(10),
    {
        color: 0x303030,
        textureWidth:window.innerWidth,
        textureHeight: window.innerHeight
    }
)
mirror.position.y = -1.2
mirror.rotateX(-Math.PI/2)
scene.add(mirror)

function rotateGallery(direction, newIndex){
const deltaY =  direction *(2*Math.PI/count)
new Tween(rootNode.rotation)
.to({
    y: rootNode.rotation.y + deltaY
})
.easing(Easing.Quadratic.InOut)
.start()
.onStart(()=>{
    document.getElementById('title').style.opacity = 0;
})
.onComplete(()=>{
        document.getElementById('title').innerText = titles[newIndex];

    document.getElementById('title').style.opacity = 1;
})
}

function animate( time ) {
// rootNode.rotation.y += 0.002
updateTween()
  renderer.render( scene, camera );

}

window.addEventListener('resize',()=>{
    camera.aspect = window.innerWidth/ window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight)

    mirror.getRenderTarget().setSize(
        window.innerHeight,
        window.innerWidth
    )
})

window.addEventListener('click',(ev)=>{
    const raycaster = new THREE.Raycaster();
    const mouseNDC = new THREE.Vector2(
        (ev.clientX/window.innerWidth)*2-1,
        (ev.clientY/window.innerHeight)*2-1,
    );
    raycaster.setFromCamera(mouseNDC, camera)
    const intersections = raycaster.intersectObject(rootNode, true)
    if(intersections.length>0){
        const obj = intersections[0].object
        const newIndex = obj.userData
        if(obj.name==='leftArrow'){
            rotateGallery(-1,newIndex)
        }
        if(obj.name ==='rightArrow'){
            rotateGallery(1, newIndex)
        }
    }
})

    document.getElementById('title').innerText = titles[0];
