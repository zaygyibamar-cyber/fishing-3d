let scene,camera,renderer;
let fish;

init();
animate();

function init(){

scene=new THREE.Scene();

camera=new THREE.PerspectiveCamera(75,window.innerWidth/window.innerHeight,0.1,2000);
camera.position.z=30;

renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setSize(window.innerWidth,window.innerHeight);
document.body.appendChild(renderer.domElement);

const light=new THREE.DirectionalLight(0xffffff,1);
light.position.set(10,20,10);
scene.add(light);

setBackground();
createWater();
createFish();

window.addEventListener("click",startSound,{once:true});
}

function setBackground(){
const loader=new THREE.TextureLoader();
loader.load("background.jpg",function(texture){
scene.background=texture;
});
}

function createWater(){
const geo=new THREE.PlaneGeometry(1000,1000);
const mat=new THREE.MeshPhongMaterial({color:0x003366});
const water=new THREE.Mesh(geo,mat);
water.rotation.x=-Math.PI/2;
scene.add(water);
}

function createFish(){
const geo=new THREE.SphereGeometry(3,32,32);
const mat=new THREE.MeshStandardMaterial({color:0xff8800});
fish=new THREE.Mesh(geo,mat);
fish.position.set(0,5,-20);
scene.add(fish);
}

function startSound(){
document.getElementById("rainSound").volume=0.3;
document.getElementById("windSound").volume=0.3;
document.getElementById("waterSound").volume=0.4;

document.getElementById("rainSound").play();
document.getElementById("windSound").play();
document.getElementById("waterSound").play();
}

function animate(){
requestAnimationFrame(animate);

fish.position.x=Math.sin(Date.now()*0.001)*10;

renderer.render(scene,camera);
}