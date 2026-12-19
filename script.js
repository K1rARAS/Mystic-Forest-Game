// ============================================================
// script.js — тест игрока, врагов и коллизий
// Использует классы: Geometry, Collision, VectorMath,
//                    Creature, healthString, damage, Walls, Text
// ============================================================

// ---------- 1. Канвас ----------
const canvas = document.createElement('canvas');
const mainWidth  = 1920;
const mainHeight = 1080;

canvas.width  = mainWidth;
canvas.height = mainHeight;
document.body.appendChild(canvas);

const brush = canvas.getContext('2d');

let scale = 1, offX = 0, offY = 0;

function resizeCanvas() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    scale = Math.min(canvas.width / mainWidth, canvas.height / mainHeight);
    offX  = (canvas.width  - mainWidth  * scale) / 2;
    offY  = (canvas.height - mainHeight * scale) / 2;
    brush.setTransform(scale, 0, 0, scale, offX, offY);
}

function toGame(event) {
    const r = canvas.getBoundingClientRect();
    return {
        clientX: (event.clientX - r.left - offX) / scale,
        clientY: (event.clientY - r.top  - offY) / scale,
        button:  event.button
    };
}

const audio = new AudioR([
    { name: 'music', src: '.\\resource\\dlya-pridaniya-misticheskoy-atmosferyi.mp3', count: 1, loop: true }  // count = 1, пул не нужен
])

function moveEvent(event){
    menu.moveEvent(toGame(event)); 
}

function clickEvent(event){
    menu.clickEvent(toGame(event))
}

function moveEventR(event){
    rmenu.moveEvent(toGame(event)); 
}

function clickEventR(event){
    rmenu.clickEvent(toGame(event))
}

resizeCanvas();

var statusGame = [true, false, false]
function initEvent(){
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousedown', onClick);
    window.addEventListener('keydown', sp);
    window.addEventListener('keyup', go);
}


function onMove(event){
    const ev = toGame(event);
    if (statusGame[0]) menu.moveEvent(ev);
    if (statusGame[2]) rmenu.moveEvent(ev);
}

function onClick(event){
    audio.startLoop('music', 0.4)
    const ev = toGame(event);
    if (statusGame[0]) menu.clickEvent(ev);
    if (statusGame[1]) World.player.hit(World.enemy);
    if (statusGame[2]) rmenu.clickEvent(ev);
}

function sp(event){
    if (statusGame[1]) return;                       // клавиши только в игре
    const idx = KEY_INDEX[event.key.toLowerCase()];
    if (idx !== undefined) World.player.switcher(idx);
}

function go(event){
    if (statusGame[1]) return;
    const idx = KEY_INDEX[event.key.toLowerCase()];
    if (idx !== undefined) World.player.switcher(10 + idx);
}
var sw = 0
function swit(){
    first = true
    sw += 1
    if(sw > 2){
        sw = 0
    }
}

function set_swit(value){
    first = true
    sw = value
}

//
//var player = new Creature(100, 100, 5, brush)
const geo = new Geometry(brush)
//var enemy = new Enemy(500, 100, 1, brush)
var World = new WorldG(brush)
var menu = new Menu(brush)
var rmenu = new Rmenu(brush)

var KEY_INDEX = {'w': 0, 's': 1, 'a': 2, 'd': 3};

function sp(event){ // keydown — нажали
    var idx = KEY_INDEX[event.key.toLowerCase()];
    if (idx !== undefined) World.player.switcher(idx);
}
function go(event){ // keyup — отпустили
    var idx = KEY_INDEX[event.key.toLowerCase()];
    if (idx !== undefined) World.player.switcher(10 + idx);
}

function hit(event){
    World.player.hit(World.enemy)
}


const TICK = 1000 / 60
let last = performance.now()
let acc = 0
let g = 0

var first = true

function restart(value){
    World.restart()
}

function rebuild(){
    World.restart()
    World.pause = false
}

initEvent()
function game(now){
    acc += now - last
    last = now
    if(acc > 250)acc = 250
    while(acc >= TICK){
        acc -= TICK
        g += 1
    }

    geo.createRect(0,0,5000,5000,'black','center')

    

    if(sw === 0){
        if(first){statusGame = [true, false, false],first = false}
        menu.update()
    }
    if(sw === 1){
        if(first){statusGame = [false, true, false]; first = false; World.pause = true}
        World.update(g)
        if(!World.player.h.alive){
            rmenu.update_score(World.save_score)
            swit()
        }
    }
    if(sw === 2){
        if(first){statusGame = [false, false, true]; first = false}
        rmenu.update()
    }

    //player.update()
    //enemy.update(player)

    requestAnimationFrame(game)
}
requestAnimationFrame(game)
game()
