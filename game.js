let scene, camera, renderer;
let fishes = [];
let raycaster, mouse;
let score = 0;

init();
animate();

function init(){

    scene = new THREE.Scene();

    // Background
    const loader = new THREE.TextureLoader();
    loader.load("background.jpg", function(texture){
        scene.background = texture;
    });

    camera = new THREE.PerspectiveCamera(
        60,
        window.innerWidth/window.innerHeight,
        0.1,
        1000
    );
    camera.position.z = 40;

    renderer = new THREE.WebGLRenderer({
        antialias:false,
        powerPreference:"high-performance"
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(1);
    document.body.appendChild(renderer.domElement);

    const light = new THREE.DirectionalLight(0xffffff,1);
    light.position.set(0,50,50);
    scene.add(light);

    createWater();
    createFishes();

    raycaster = new THREE.Raycaster();
    mouse = new THREE.Vector2();

    window.addEventListener("click", onClick);
    window.addEventListener("resize", onResize);

    startAmbientSound();
}

function createWater(){
    const geo = new THREE.PlaneGeometry(500,500);
    const mat = new THREE.MeshBasicMaterial({color:0x003366});
    const water = new THREE.Mesh(geo,mat);
    water.rotation.x = -Math.PI/2;
    water.position.y = -10;
    scene.add(water);
}

function createFishes(){

    const geo = new THREE.BoxGeometry(3,1.5,1);
    const mat = new THREE.MeshLambertMaterial({color:0xff9900});

    for(let i=0;i<10;i++){
        const fish = new THREE.Mesh(geo,mat);
        fish.position.set(
            Math.random()*40-20,
            Math.random()*10,
            Math.random()*-30
        );
        fish.speed = 0.01 + Math.random()*0.02;
        scene.add(fish);
        fishes.push(fish);
    }
}

function animate(){

    requestAnimationFrame(animate);

    fishes.forEach(fish=>{
        fish.position.x += Math.sin(Date.now()*fish.speed)*0.2;
    });

    renderer.render(scene,camera);
}

function onClick(event){

    mouse.x = (event.clientX / window.innerWidth)*2 -1;
    mouse.y = -(event.clientY / window.innerHeight)*2 +1;

    raycaster.setFromCamera(mouse,camera);
    const intersects = raycaster.intersectObjects(fishes);

    if(intersects.length>0){

        const fish = intersects[0].object;

        scene.remove(fish);
        fishes = fishes.filter(f=>f!==fish);

        document.getElementById("fishSound").play();

        score++;
        document.getElementById("score").innerText = "Score: " + score;

        spawnNewFish();
    }
}

function spawnNewFish(){

    const geo = new THREE.BoxGeometry(3,1.5,1);
    const mat = new THREE.MeshLambertMaterial({color:0xff9900});

    const fish = new THREE.Mesh(geo,mat);

    fish.position.set(
        Math.random()*40-20,
        Math.random()*10,
        Math.random()*-30
    );

    fish.speed = 0.01 + Math.random()*0.02;

    scene.add(fish);
    fishes.push(fish);
}

function startAmbientSound(){

    const rain = document.getElementById("rainSound");
    const wind = document.getElementById("windSound");
    const water = document.getElementById("waterSound");

    rain.volume = 0.3;
    wind.volume = 0.3;
    water.volume = 0.4;

    document.body.addEventListener("click", function(){
        rain.play();
        wind.play();
        water.play();
    }, {once:true});
}

function onResize(){
    camera.aspect = window.innerWidth/window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}
