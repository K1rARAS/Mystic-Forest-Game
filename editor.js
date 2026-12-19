class Geometry{
  constructor(brush){
    this.pen = brush
  }

  cRelativeTo(value){
    const list = ['topleft','center'];
    var box = {};
    for(let i = 0; i < list.length; i++){
        const key = list[i];
        box[key] = (value === key);
    }
    return box
  }

  center(x,y,width,height){
    return {x: x - width/2,y: y - height/2}
  }

  top_left(x,y){
    return {x: x, y: y}
  }

  createRoundRect(x, y, width, height, radius, color, location = 'topleft',angle = 0){
    const pen = this.pen
    pen.save()
    pen.fillStyle = color

    const loc = this.cRelativeTo(location)

    var Coords = {}
    var X = 0
    var Y = 0

    if(loc.center){
        Coords = this.center(x, y, width, height)
        X = Coords.x
        Y = Coords.y
    }
    if(loc.topleft){
        Coords = this.top_left(x, y)
        X = Coords.x
        Y = Coords.y
    }

    pen.translate(x,y)
    pen.rotate(angle * Math.PI / 180)

    pen.beginPath()
    pen.roundRect(X-x, Y-y, width, height, radius)
    pen.fill()
    pen.restore()
  }

  createRect(x, y, width, height, color, location, b_color = 'black', b_width = 1, angle = 0){
    const pen = this.pen
    pen.save()
    pen.fillStyle = color
    pen.strokeStyle = b_color
    pen.lineWidth = b_width

    const loc = this.cRelativeTo(location)

    var Coords = {}
    var X = 0
    var Y = 0

    if(loc.center){
        Coords = this.center(x, y, width, height)
        X = Coords.x
        Y = Coords.y
    }
    if(loc.topleft){
        Coords = this.top_left(x, y)
        X = Coords.x
        Y = Coords.y
    }
    pen.translate(x,y)
    pen.rotate(angle * Math.PI / 180)
    pen.beginPath()
    pen.fillRect(X-x, Y-y, width, height)
    pen.strokeRect(X-x, Y-y, width, height)
    pen.restore()
  }

  createCircle(x, y, radius, color, location = 'topleft'){
    const pen = this.pen
    pen.save()
    pen.fillStyle = color

    const loc = this.cRelativeTo(location)

    var Coords = {}
    var X = 0
    var Y = 0

    const width = radius
    const height = radius


    if(loc.center){
        Coords = this.center(x, y, width, height)
        X = Coords.x
        Y = Coords.y
    }
    if(loc.topleft){
        Coords = this.top_left(x, y)
        X = Coords.x
        Y = Coords.y
    }

    pen.beginPath()
    pen.arc(X, Y, radius ,0 , 2 * Math.PI)
    pen.fill()
    pen.restore()
  }
  createLine(x1, y1, x2, y2, color, width){
    const pen = this.pen
    pen.save()

    pen.strokeStyle = color
    pen.lineWidth = width

    pen.beginPath()

    pen.moveTo(x1,y1)
    pen.lineTo(x2,y2)
    pen.lineTo(x1,y1)

    pen.stroke()

    pen.restore
  }
}

class Images{
    constructor(brush){
        this.imgPaths = {}
        this.keys = []
        this.pen = brush
    }

    cRelativeTo(value){
        const list = ['topleft','center'];
        var box = {};
        for(let i = 0; i < list.length; i++){
            const key = list[i];
            box[key] = (value === key);
        }
        return box
    }

    center(x,y,width,height){
        return {x: x - width/2,y: y - height/2}
    }

    top_left(x,y){
        return {x: x, y: y}
    }

    downloadImage(name, src){
        const img = new Image();
        img.src = src;
        img.onload = () => {this._save_img(name,img)}
    }

    _save_img(name_img, img){
        this.imgPaths[`img${name_img}`] = img
        this.keys.push(`img${name_img}`)
    }

    get_key(index){
        return {'key': this.keys[index]}
    }

    DrawImage(key, x, y,location = 'topleft', angle = 0){
        var img_is_download = false
        if(!this.keys) return;
        if(!this.imgPaths) return;
        if(!this.pen) return;

        for(let i = 0; i < this.keys.length; i++){
            if(this.keys[i] === key){
                img_is_download = true
            }
        }
        if(!img_is_download){
            console.log(`Изображение не загружено: ${key}`)
            return
        }
        
        const pen = this.pen

        const width = this.imgPaths[key].width
        const height = this.imgPaths[key].height

        pen.save()

        const loc = this.cRelativeTo(location)

        var Coords = {}
        var X = 0
        var Y = 0

        if(loc.center){
            Coords = this.center(x, y, width, height)
            X = Coords.x
            Y = Coords.y
        }
        if(loc.topleft){
            Coords = this.top_left(x, y)
            X = Coords.x
            Y = Coords.y
        }

        pen.translate(x, y)
        pen.rotate(angle * Math.PI / 180)
        pen.drawImage(this.imgPaths[key],X-x,Y-y,width,height)
        pen.restore()
    }
}

class Text{
    constructor(brush,color='black',size=18){
        this.pen = brush
        this.Style = `${size}px Arial`
        this.Color = color
    }

    cRelativeTo(value){
        const list = ['topleft','center'];
        var box = {};
        for(let i = 0; i < list.length; i++){
            const key = list[i];
            box[key] = (value === key);
        }
        return box
    }

    center(x,y,width,height){
        return {x: x - width/2,y: y - height/2}
    }

    top_left(x,y){
        return {x: x, y: y}
    }
    
    resizeText(size){
        this.Style = `${size}px Arial`
    }

    recolor(color){
        this.Color = color
    }

    writeText(text, x, y, location = 'topleft', angle = 0){
    const pen = this.pen

    pen.save()

    pen.font = this.Style          // шрифт — ДО измерения
    pen.fillStyle = this.Color

    const value = pen.measureText(text)
    const width = value.width
    const height = value.actualBoundingBoxAscent + value.actualBoundingBoxDescent

    const loc = this.cRelativeTo(location)

    let X = x, Y = y
    if(loc.center){
        const c = this.center(x, y, width, height)
        X = c.x
        Y = c.y
    }

    pen.translate(x, y)
    pen.rotate(angle * Math.PI / 180)

    // вертикальное центрирование честнее делать через baseline
    if(loc.center){
        pen.textBaseline = 'middle'
        pen.textAlign = 'center'
        pen.fillText(text, 0, 0)
    } else {
        pen.fillText(text, 0, 0)
    }

    pen.restore()
}
}
  
class AnimationImage{
    constructor(brush, src_list, duration){
        this.src = src_list
        this.classImg = new Images(brush)
        this.imgs = []
        for(let i = 0; i < this.src.length; i++){
           this.classImg.downloadImage(i,this.src[i]) 
           this.imgs.push(`img${i}`)
        }
        this.tmr = new Timer(duration, this.imgs)
        this.activate = false
        this.res = null 
    }

    cRelativeTo(value){
        const list = ['topleft','center'];
        var box = {};
        for(let i = 0; i < list.length; i++){
            const key = list[i];
            box[key] = (value === key);
        }
        return box
    }

    center(x,y,width,height){
        return {x: x - width/2,y: y - height/2}
    }

    top_left(x,y){
        return {x: x, y: y}
    }

    anim_true(){
        this.activate = true
    }
    
    anim_false(){
        this.activate = false
    }

    timer(tick){
        this.res = this.tmr.timer_update(tick)
    }

    draw(x, y, location = 'topleft', angle = 0){
        if (this.activate){
            this.classImg.DrawImage(this.res, x, y, location, angle)
        }
        if (!this.activate){
            this.classImg.DrawImage(this.res, x, y, location, angle)
        }
    }   
    
    reset(x,y,location){
        if (this.activate){
            this.classImg.DrawImage(this.imgs[0], x, y, location)
        }
    }
    
    


    cursorImg(is_true,x ,y ,location = 'topleft', angle = 0){
        if(is_true){
            this.classImg.DrawImage(this.imgs[1], x, y, location, angle)
        }
        else{
            this.classImg.DrawImage(this.imgs[0], x, y, location, angle)
        }
    }
    
/*
    cursorObj(obj, is_true,x ,y ,location = 'topleft', angle = 0 ){
        if(is_true){
            createRoundRect(x, y, width, height, radius, color, location = 'topleft',angle = 0)
        }
        else{
            createRoundRect(x, y, width, height, radius, color, location = 'topleft',angle = 0)
        }
    }
  */ 
}

class Timer{
    constructor(max, values = null){
        this.duration = max
        this.index = 0
        if(values !== null && values !== undefined){
            this.values = values
            this.len = this.values.length
        }
        else {
            this.values = []
            this.len = 0
        }
    }

    tiktimer(){
        this.current += 1
    }
    
    cleartimer(){
        this.current = 0
    }

    timer_update(tick){
        if(tick % this.duration === 0){
            if(this.index + 1 < this.len){
                this.index += 1
            }
            else{
                this.index = 0
            }
        }
        return this.values[this.index]

    }

}

class Kinematic{
    constructor(){

    }

    vector_one(x1, x2){
        //вектор...радиус вектор
        return x2 - x1
    }

    path_one(x1, x2){
        //путь
        return Math.abs(x2 - x1)
    }

    vector_two_c(x1, y1, x2, y2){
        //вектор 
        return {x: this.vector_one(x1, x2), y: this.vector_one(y1, y2)}
    }

    path_two_c(x1, y1, x2, y2){
        //путь
        return {x: this.path_one(x1, x2), y: this.path_one(y1, y2)}
    }

    vector_two_v(dx, dy){
        //вектор 
        return {x: dx, y: dy}
    }

    path_two_v(dx, dy){
        //путь
        return {x: Math.abs(dx), y: Math.abs(dy)}
    }

    vector_move(d1x, d1y, d2x, d2y){
        //вектор перемещения
        return {x: d2x - d1x, y: d2y - d1y}
    }

    middle_speed(d1x, d1y, d2x, d2y, dTime){
        //средняя скорость
        return this.vector_move(d1x, d1y, d2x, d2y)/dTime
    }


}

class Dynamic{
    constructor(){
        this.G = 6.67 / 100000000000
    }
    radius(x,y,cx,cy){
        const dx = x - cx
        const dy = y - cy
        return Math.sqrt(dx * dx + dy * dy)
    }

    universal_gravitation(m1,m2,x,y,cx,cy){
        const G = this.G
        return G * ((m1 * m2) / (this.radius(x, y, cx, cy) * this.radius(x, y, cx, cy)))
    }

    cosmic_speed(M, x, y, cx, cy){
        const G = this.G
        return Math.sqrt(G * M / this.radius(x, y, cx, cy))
    }

    impulse(M, v){
        return M * v
    }

    pressure(F, S){
        return F / S
    }

    
    moment_of_force(F, L){
        return F * L
    }

    sliding_friction_force(uy, N){
    return uy * N
    }
}

class VectorMath {
    Length(x1, y1, x2, y2) {
        const dx = x2 - x1, dy = y2 - y1;
        return Math.sqrt(dx*dx + dy*dy);
    }

    LengthV(v1, v2) {
        return this.Length(v1.x, v1.y, v2.x, v2.y);
    }

    NormalV(x1, y1, x2, y2) {
        const dx = x2 - x1, dy = y2 - y1;
        const len = Math.sqrt(dx*dx + dy*dy);
        if (len === 0) return { x: 0, y: 0 };
        return { x: dx / len, y: dy / len };
    }

    NormalVV(v1, v2) {
        return this.NormalV(v1.x, v1.y, v2.x, v2.y);
    }

    Scalar(x1, y1, x2, y2) { return x1*x2 + y1*y2; }
    ScalarV(v1, v2)       { return v1.x*v2.x + v1.y*v2.y; }

    // Разложение v на проекцию на n и ортогональную часть
    DividePP(v, n) {
        const s = this.ScalarV(v, n);
        const proj = { x: s * n.x, y: s * n.y };
        const orth = { x: v.x - proj.x, y: v.y - proj.y };
        return { proj, orth };
    }

    Perpen(v) { return { x: -v.y, y: v.x }; }
    VMult(v1, v2) { return v1.x * v2.y - v1.y * v2.x; }

    TPifogora(dx, dy){
        return Math.sqrt(dx * dx + dy * dy)
    }
}


class Collision {
    constructor() {
        this.MV = new VectorMath();
    }

    clamp(t, min, max) {
        return Math.max(min, Math.min(max, t));
    }

    ClosestPoint(p, A, B) {
        const D = { x: B.x - A.x, y: B.y - A.y };
        const lenSq = this.MV.ScalarV(D, D);
        if (lenSq === 0) return { x: A.x, y: A.y };

        const V = { x: p.x - A.x, y: p.y - A.y };
        const t = this.clamp(this.MV.ScalarV(V, D) / lenSq, 0, 1);
        return { x: A.x + t * D.x, y: A.y + t * D.y };
    }

    DistPointSegment(p, A, B) {
        const cp = this.ClosestPoint(p, A, B);
        return this.MV.LengthV(p, cp);
    }

    CircleVsSegment(p, r, A, B) {
        const closest = this.ClosestPoint(p, A, B);
        const d = this.MV.LengthV(p, closest);

        if (d >= r) return null;

        let n;
        if (d === 0) {
            // центр на отрезке — берём нормаль к отрезку
            const D = { x: B.x - A.x, y: B.y - A.y };
            const L = Math.sqrt(D.x*D.x + D.y*D.y);
            n = L === 0 ? { x: 0, y: 0 } : { x: -D.y / L, y: D.x / L };
        } else {
            // от ближайшей точки к центру круга
            n = this.MV.NormalVV(closest, p);
        }

        return { closest, penetration: r - d, normal: n };
    }

    PushOut(p, n, penetration) {
        return { x: p.x + n.x * penetration, y: p.y + n.y * penetration };
    }

    Slide(v, n) {
        const d = this.MV.ScalarV(v, n);
        if (d >= 0) return v;
        return { x: v.x - d * n.x, y: v.y - d * n.y };
    }

    AABB(a, b) {
        return a.x < b.x + b.w && a.x + a.w > b.x &&
               a.y < b.y + b.h && a.y + a.h > b.y;
    }

    CircleVsCircle(p1, r1, p2, r2) {
        return this.MV.LengthV(p1, p2) < r1 + r2;
    }

    // Для существ: возвращает нормаль и проникновение, как CircleVsSegment
    CircleVsCircleInfo(p1, r1, p2, r2) {
        const d = this.MV.LengthV(p1, p2);
        if (d >= r1 + r2) return null;

        let n;
        if (d === 0) {
            n = { x: 1, y: 0 }; // вырожденный случай — выталкиваем вправо
        } else {
            n = this.MV.NormalVV(p2, p1); // от p2 к p1
        }
        return { normal: n, penetration: r1 + r2 - d };
    }
}

class AudioR {
    constructor(src_list){
        this.soundSet = {}

        for(let i = 0; i < src_list.length; i++){
            const name  = src_list[i].name
            const src   = src_list[i].src
            const count = src_list[i].count

            this.soundSet[name] = []
            for(let j = 0; j < count; j++){
                const a = new Audio(src)
                if(src_list[i].loop){ a.loop = true }   // фоновые звуки зациклены
                this.soundSet[name].push(a)
            }
        }

        this.cursor = {}
        for(const name in this.soundSet){
            this.cursor[name] = 0
        }
    }

    play(name, vol = 1){
        const pool = this.soundSet[name]
        if(!pool) return

        const a = pool[this.cursor[name]]
        this.cursor[name] = (this.cursor[name] + 1) % pool.length

        a.volume = vol
        a.currentTime = 0
        a.play()
    }

    // управление фоновым треком
    startLoop(name, vol = 0.4){
    const a = this.soundSet[name][0]
    if(!a) return
    if(!a.paused) return            // уже играет — не трогаем
    a.loop = true
    a.volume = vol
    a.currentTime = 0
    a.play().catch(() => {})
}

    stopLoop(name){
        const a = this.soundSet[name][0]
        if(!a) return
        a.pause()
        a.loop = false
        a.currentTime = 0
    }
}
class AniButton{
    constructor(brush,x , y, width, height,size , status){//{text:'rrr',sts1:{color:green, colorT: 'red',location:center},sts2:{color:orange}}
        this.pen = brush
        this.geo = new Geometry(this.pen)
        this.txt = new Text(brush)
        this.x = x
        this.y = y
        this.width = width
        this.height = height
        this.sts = status
        this.size = size
        this.hidder = true

        this.text = this.sts.text
        this.c1 = this.sts.sts1.color
        this.c2 = this.sts.sts2.color
        this.ct1 = this.sts.sts1.colorT
        this.ct2 = this.sts.sts2.colorT
        this.loc1 = this.sts.sts1.location
        this.loc2 = this.sts.sts2.location

        this.target = {'f':{'x':this.x,'y':this.y,'w':this.width,'h':this.height, 'r':0, 'c':this.c1,'l':this.loc1},'t':{'t':this.text ,'x':this.x , 'y':this.y,'l':this.loc1}}
    }

    cRelativeTo(value){
    const list = ['topleft','center'];
    var box = {};
    for(let i = 0; i < list.length; i++){
        const key = list[i];
        box[key] = (value === key);
        }
    return box
    }

    center(x,y,width,height){
        return {x: x - width/2,y: y - height/2}
    }

    top_left(x,y){
        return {x: x, y: y}
    }

    Round(event){
        var location = this.loc1

        const loc = this.cRelativeTo(location)

        var Coords = {}
        var X = 0
        var Y = 0

        if(loc.center){
            Coords = this.center(this.x, this.y, this.width, this.height)
            X = Coords.x
            Y = Coords.y
        }
        if(loc.topleft){
            Coords = this.top_left(this.x, this.y)
            X = Coords.x
            Y = Coords.y
        }

        this.defoult()

        this.hidder = true
        if(event.clientX > X && event.clientY > Y && event.clientX < X + this.width && event.clientY < Y + this.height){
            this.hidder = false
            this.EventMove()
        }
    }

    defoult(){
        if(this.hidder){
            this.txt.recolor(this.ct1)
            this.txt.resizeText(this.size)
            this.target = {'f':{'x':this.x,'y':this.y,'w':this.width,'h':this.height, 'r':0, 'c':this.c1,'l':this.loc1},'t':{'t':this.text ,'x':this.x , 'y':this.y,'l':this.loc1}}
        }
    }
    EventMove(){
        this.txt.recolor(this.ct2)
        this.txt.resizeText(this.size)
        this.target = {'f':{'x':this.x,'y':this.y,'w':this.width,'h':this.height, 'r':0, 'c':this.c2,'l':this.loc2},'t':{'t':this.text ,'x':this.x , 'y':this.y,'l':this.loc2}}
    }

    EventClick(event, func, text, on = true){
         var location = this.loc1

        const loc = this.cRelativeTo(location)

        var Coords = {}
        var X = 0
        var Y = 0

        if(loc.center){
            Coords = this.center(this.x, this.y, this.width, this.height)
            X = Coords.x
            Y = Coords.y
        }
        if(loc.topleft){
            Coords = this.top_left(this.x, this.y)
            X = Coords.x
            Y = Coords.y
        }

        if(event.clientX > X && event.clientY > Y && event.clientX < X + this.width && event.clientY < Y + this.height){
            if(on && event.button === 0){
                func(text)
            }
    }
    }

    update(){
       this.geo.createRoundRect(this.target.f.x,this.target.f.y,this.target.f.w,this.target.f.h, 10, this.target.f.c,this.target.f.l)
       this.txt.writeText(this.target.t.t ,this.target.t.x , this.target.t.y,this.target.t.l)
    }

}


