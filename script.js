class Geometry {
    constructor(brush){
        this.brush = brush
    }
    drawRect(x1, y1, width, height, color, b_color = 'black', b_width = 1){
        const brush = this.brush

        brush.fillStyle = color
        brush.strokeStyle = b_color
        brush.lineWidth = b_width

        brush.fillRect(x1, y1, width, height)
        brush.strokeRect(x1, y1, width, height)
    }

    drawCircle(x1, x2, radius, color, b_color = 'black', b_width = 1){
        const brush = this.brush

        brush.fillStyle = color
        brush.strokeStyle = b_color
        brush.lineWidth = b_width

        brush.beginPath()

        brush.arc(x1, x2, radius, 0, 2 * Math.PI)

        brush.fill()
        brush.stroke()
    }

    drawText(x, y, color, text) {
      const brush = this.brush;
      brush.font = '200px Arial'
      brush.fillStyle = color;   
      brush.textBaseline = 'top'; 
      brush.fillText(text, x, y);
}
}

class DownloaderImages {
    constructor(brush){
        this.brush = brush
        this.images = []
    }

    draw_picture(name,src, x, y){
        const PE = new Image()
        PE.src = src

        PE.onload = () => {this.images.push({img:PE, pos:{x: x, y:y}}),this._draw(PE, x, y)}
    }

    _draw_static(index){
      const item = this.images[index]
      if (!item) return
      this._draw(item.img, item.pos.x, item.pos.y)
    }

    _draw_d(index, x, y){
      const item = this.images[index]
      if (!item) return
      this._draw(item.img, x, y)
    }

    _draw(obj, x, y){
        const brush = this.brush
        brush.drawImage(obj, x, y)
    }
}

class Walls {
  constructor(){
    this.walls = []
    this.radius = 20
  }

  createWall(x1, y1, x2, y2){
    const dx = x2 - x1
    const dy = y2 - y1
    const len = Math.sqrt(dx * dx + dy * dy)
    this.walls.push({
      x: x1, y: y1,              
      dx: dx / len, dy: dy / len,
      len: len                   
    })
  }

 
  point(wall, px, py){
    let t = (px - wall.x) * wall.dx + (py - wall.y) * wall.dy
    t = Math.max(0, Math.min(wall.len, t)) // ограничиваем отрезком
    return { x: wall.x + wall.dx * t, y: wall.y + wall.dy * t }
  }

  collision(obj){
    for (const wall of this.walls){
      const point = this.point(wall, obj.x, obj.y)
      const distX = obj.x - point.x
      const distY = obj.y - point.y
      const dist = Math.sqrt(distX * distX + distY * distY)

      if (dist < this.radius){
        
        const nx = distX / dist
        const ny = distY / dist

        
        obj.x = point.x + nx * this.radius
        obj.y = point.y + ny * this.radius

       
        const dot = obj.speedx * nx + obj.speedy * ny
        if (dot < 0){
          obj.speedx -= 2 * dot * nx
          obj.speedy -= 2 * dot * ny
        }
      }
    }
  }
}

class btnImage{
  constructor(name ,x ,y ,width, height, src_s, brush, func = null){
    this.name = name
    this.x = x
    this.y = y
    this.width = width
    this.height = height
    this.src = src_s
    this.func = func
    this.img = new DownloaderImages(brush)
    this.downloader = false
    this.state = 1
  }

  _start(){
    if(!this.downloader){
      for(var i = 0; i < this.src.length; i++){
        this.img.draw_picture(i,this.src[i],this.x, this.y)
        this.downloader = true
      }
    }
  }

  update(){
    this.img._draw_static(this.state - 1)
  }

  move_update(event){
    if (this.state > 1){
    this.state -= 1
    }
    if(event.clientX > this.x && event.clientX < this.x + this.width && event.clientY > this.y && event.clientY < this.y + this.height){
      this.update()
      if(this.state <= 2){
        this.state += 1
      }
    }
    
  }

  click_update(event){
    if(event.clientX > this.x && event.clientX < this.x + this.width && event.clientY > this.y && event.clientY < this.y + this.height){
      this.func()
    }

  }


}

class Player{
    constructor(x, y, health, power){
        this.x = x
        this.y = y
        this.pen = new DownloaderImages(ctx)
        this.p = this.pen.draw_picture('player', '.\\resource\\player.png',this.x, this.y)
        this.health = new health_string(health)
        this.power = power
        this.radiusHit = 70
        this.speedx = 0
        this.speedy = 0
        this.alive = true

        this.keys = {up: false, down: false, left: false, right:false, click: false}
    }
    handleInput() {
      let dx = 0;
      let dy = 0;

      if (this.keys.left)  dx -= 1;
      if (this.keys.right) dx += 1;
      if (this.keys.up)    dy -= 1;
      if (this.keys.down)  dy += 1;

      const len = Math.hypot(dx, dy);
      if (len > 0) {
        this.speedx = (dx / len) * 3;
        this.speedy = (dy / len) * 3;
      } else {
        this.speedx = 0;
        this.speedy = 0;
      }
    }
  update(walls) {
    this.handleInput();

    this.x += this.speedx;
    this.y += this.speedy;
    let obj = {x:this.x,y:this.y,speedx:this.speedx,speedy:this.speedy,defaultSpeed:{x: 0, y: 0}}
    walls.collision(obj, walls)
    this.x = obj.x
    this.y = obj.y
    this.speedx = obj.speedx
    this.speedy = obj.speedy
  }

  draw(geo) {
    if(this.alive){
      this.health.draw({x:this.x,y:this.y}, geo)
      this.pen._draw_d(0,this.x, this.y)
    }
  }

  uron(value){
    this.health.reduce(value)
    if (this.health.current <= 0){
      this.alive = false
    } 

  }

  hitEnemy(objects){
    var dist = 0
    var X = 0
    var Y = 0
    for(var i = 0; i < objects.length; i++){
      X = this.x - objects[i].x
      Y = this.y - objects[i].y
      dist = Math.sqrt(X * X + Y * Y)
      if(dist <= this.radiusHit){
        objects[i].uron(this.power)
      }
    }
  }
}

class Enemy{
  constructor(x, y, health, power){
    this.x = x
    this.y = y
    this.health = new health_string(health)
    this.power = power
    this.pen = new DownloaderImages(ctx)
    this.e = this.pen.draw_picture('enemy','.\\resource\\zombie.png',this.x,this.y)
    this.speedx = 1
    this.speedy = 1
    this.speed = 1
    this.radius = 25
    this.last = 0
    this.radiusHit = 40
    this.radius_vision = 300
    this.alive = true
  }

  follow(obj, target){
    const dx = target.x - obj.x
    const dy = target.y - obj.y
    const dist = Math.sqrt(dx * dx + dy * dy)
    


    if(dist > 0){
      obj.speedx = (dx / dist) * obj.speed
      obj.speedy = (dy / dist) * obj.speed
    }
    if (dist < this.radius) {
    obj.speedx = 0
    obj.speedy = 0
    }
    if (dist > this.radius_vision) {
    obj.speedx = 0
    obj.speedy = 0
    }
    return obj
  }

  update(target){
    var obj = {x: this.x, y: this.y, speedx: this.speedx, speedy: this.speedy, speed: this.speed}
    obj = this.follow(obj, target)
    this.speedx = obj.speedx
    this.speedy = obj.speedy
    this.x += this.speedx
    this.y += this.speedy
  }

  uron(value){
    this.health.reduce(value)
    if (this.health.current <= 0){
      this.alive = false
      cnt += 1
    } 

  }
  draw(geo) {
    if(this.alive){
      this.health.draw({x: this.x, y:this.y},geo)
      this.pen._draw_d(0, this.x, this.y)
    }
  }

  attack_timer(){
    this.last += 1
    if(this.last === 10){
      this.last = 0
      return true
    }
    return false
  }

  hitEnemy(objects){
    var dist = 0
    var X = 0
    var Y = 0
    for(var i = 0; i < objects.length; i++){
      X = this.x - objects[i].x
      Y = this.y - objects[i].y
      dist = Math.sqrt(X * X + Y * Y)
      if(dist <= this.radiusHit && this.attack_timer()){
        objects[i].uron(this.power)
      }
    }
  }
  relife(){
    var health = 100 * cnt * 0.1 
    this.health = new health_string(health)
    this.alive = true
  }
}

class health_string{
  constructor(value){
    this.max = value
    this.current = this.max
    this.len = 80
    this.up = 40
    this.height = 10
    this.width = 20
  }

  reduce(value){
    if (this.current - value >= 0)
      this.current -= value
  }

  draw(obj, geo){
    geo.drawRect(obj.x, obj.y - this.up, this.max / this.max * this.len, this.height, 'red')
    geo.drawRect(obj.x, obj.y - this.up, this.current / this.max * this.len, this.height, 'green')
  }
  

}

class static_object_massive{
  constructor(src,positions){
    this.pen = new DownloaderImages(ctx)
    this.src = src
    this.positions = positions
    for(var i = 0; i < this.positions.length; i++){
      this.pen.draw_picture('tree',src, this.positions[i].x, this.positions[i].y)
    }
  }
  
  update_static(){
    for(var i = 0; i < this.positions.length; i++){
      this.pen._draw_static(i)
    }
  }
}

class end_frame{
  constructor(){
    this.text1 = {text: 'Victory',color: 'green'}
    this.text2 = {text: 'Lose',color: 'red'}
    this.x = 1920 / 2
    this.y = 1080 / 2
    this.pen = new Geometry(ctx)
  }
  show(){
    var text = ''
    var color = ''
    text = this.text2.text
    color = this.text2.color
    if(cnt > 6){
      text = this.text1.text
      color = this.text1.color
    }
    this.pen.drawRect(0,0,1920,1080,'black')
    this.pen.drawText(this.x, this.y, color, text)
    this.pen.drawText(this.x, this.y - this.y / 2 , color, `Score: ${cnt}`)
  }
}


var canvas = document.createElement('canvas')
canvas.width = 1920
canvas.height = 1080
document.body.appendChild(canvas)
var ctx = canvas.getContext('2d')
var geo = new Geometry(ctx)
var walls =  new Walls()
var figure = geo.drawRect(0,0,1920,1080,'orange','blue',100)
walls.createWall(0,0,1920,0)
walls.createWall(0,0,0,1080)
walls.createWall(1860,0,1860,1080)
walls.createWall(0,1000,1920,1000)
var AUDIO = new Audio(src = '.\\resource\\dlya-pridaniya-misticheskoy-atmosferyi.mp3')
function initEventL(){
    window.addEventListener('keydown', go)
    window.addEventListener('keyup', stop)
    window.addEventListener('click', hit)
    window.addEventListener('mousemove', move)
    window.addEventListener('click', click_btn)
    AUDIO.addEventListener('ended', replayAudio)
}

function replayAudio(){
  AUDIO.currentTime = 0;     
  AUDIO.play();
}
function click_btn(event){
  if(gameOver) btn.click_update(event)
}

function move(event){
  btn.move_update(event)
}

function go(event){
  if(!audio_is_play){
    AUDIO.play()
  }
  if (event.key === 'w' || event.key === 'ArrowUp')    player.keys.up = true;
  if (event.key === 's' || event.key === 'ArrowDown')  player.keys.down = true;
  if (event.key === 'a' || event.key === 'ArrowLeft')  player.keys.left = true;
  if (event.key === 'd' || event.key === 'ArrowRight') player.keys.right = true;
}
function stop(event){
  if (event.key === 'w' || event.key === 'ArrowUp')    player.keys.up = false;
  if (event.key === 's' || event.key === 'ArrowDown')  player.keys.down = false;
  if (event.key === 'a' || event.key === 'ArrowLeft')  player.keys.left = false;
  if (event.key === 'd' || event.key === 'ArrowRight') player.keys.right = false;
}

function hit(event){
  console.log(event)
  player.hitEnemy([enemy,enemy2,enemy3])
  enemy.hitEnemy([player])
}
function n(){}
function restart(){
  gameOver = false
  player = new Player(200, 200, 100, 10)
  enemy = new Enemy(100, 500, 100, 1)
  enemy2 = new Enemy(1300, 800, 150, 10)
  enemy3 = new Enemy(900, 300, 100, 10)
  cnt = 0
}
var player = new Player(200, 200, 100, 10)
var enemy = new Enemy(100, 500, 100, 1)
var enemy2 = new Enemy(1300, 800, 150, 10)
var enemy3 = new Enemy(900, 300, 100, 10)
var cnt = 0
var scena = new DownloaderImages(ctx)
var fon = scena.draw_picture('fon', '.\\resource\\tropa.png',0,0)
var forest = new static_object_massive('.\\resource\\tree.png',[{x: 0 ,y: 0 },{x: 432 ,y: 543 },{x: 233 ,y: 455 },{x: 324 ,y: 232 },{x: 765 ,y: 342 }
  ,{x: 432 ,y: 764 },{x: 1253 ,y: 543 },{x: 1234 ,y: 552 },{x: 1244 ,y: 325 },{x: 1245 ,y: 666 },{x: 433 ,y: 554 },{x: 900 ,y: 333 },{x: 789 ,y: 787 },{x: 576 ,y: 786 },{x: 546 ,y: 938 }
  ,{x: 745 ,y: 853 },{x: 856 ,y: 267 },{x: 853 ,y: 725 },{x: 838 ,y: 432 },{x: 638 ,y: 526 },{x: 836 ,y: 145 },{x: 624 ,y: 74 },{x: 1888 ,y: 666 },{x: 1655 ,y: 666 },{x: 1628 ,y: 999 }
  ,{x: 525 ,y: 642 },{x: 790 ,y: 664 },{x: 852 ,y: 852 },{x: 1786 ,y: 437 },{x: 883 ,y: 765 },{x: 1678 ,y: 765 },{x: 1267 ,y: 533 },{x: 636 ,y: 635 },{x: 1677 ,y: 532 },{x: 636 ,y:743 }
])
var end = new end_frame()
var btn = new btnImage('end' ,1920/8 ,1080/4 ,500, 500, ['.\\resource\\retry.png','.\\resource\\retry_move.png'], ctx, func = restart)
initEventL()
var oe = false
btn._start()
audio_is_play = false
var gameOver = false
alert('Управление стрелочками или WASD\nСюжет: Участились случаи исчезновения людей в таинственном лесу\nОхотник(игрок) решил разобраться в причине происходящего\nЭпизод первый:Встреча с зомби:\n\tОхотник: Как эти мертвецы вообще способны передвигаться?')
function gameLoop() {
  player.update(walls);
  enemy.update(player)
  enemy.hitEnemy([player])
  enemy2.update(player)
  enemy3.update(player)
  scena._draw_static(0)
  player.draw(geo);
  enemy.draw(geo);
  enemy2.draw(geo);
  enemy3.draw(geo)
  if(enemy.alive === false && enemy2.alive === false && enemy3.alive === false){
    enemy.relife()
  }
  forest.update_static()
  if(!player.alive){
    end.show()
    btn.update()
    gameOver = true
  }
  
  requestAnimationFrame(gameLoop);
}
gameLoop();
