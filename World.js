class WorldG{
    constructor(brush){
        this.pen = brush
        this.walls = new Wall()
        this.coord_walls = [{x1:0,y1:0, x2:1920,y2:0},{x1:0,y1:0, x2:0,y2:1080},{x1:1920,y1:0, x2:1920,y2:1080},{x1:0,y1:1080, x2:1920,y2:1080}]
        for(let i = 0; i < this.coord_walls.length ;i++){
            this.walls.create(this.coord_walls[i].x1,this.coord_walls[i].y1,this.coord_walls[i].x2,this.coord_walls[i].y2)
        }

        this.frame = new Images(this.pen)
        this.frame.downloadImage('frame1','.\\resource\\frame.png')
        this.df1 = 1
        this.cf1 = 0

        this.pause = true

        this.player = new Creature(100, 100, 5, this.walls, this.pen)
        this.enemy_stats = this.createRandomEnemy(10)
        this.enemy = []

        this.score = 0
        this.last = 0
        this.save_score = Math.max(this.last, this.score)

        for(let i = 0; i < this.enemy_stats.length; i++){
            this.enemy.push(new Enemy(this.enemy_stats[i].x, this.enemy_stats[i].y, this.enemy_stats[i].speed,this.enemy_stats[i].health,this.walls, this.pen))
        }

        this.grass = new Images(this.pen)
        this.grass.downloadImage(0,'.\\resource\\kust.png')
        this.grass_stats = this.createRandomTree(3)

        this.tree2 = new Images(this.pen)
        this.tree2.downloadImage(0,'.\\resource\\tree2_.png')
        this.tree2_stats = this.createRandomTree(12)

        this.tree = new Images(this.pen)
        this.tree.downloadImage(0,'.\\resource\\tree.png')
        this.tree_stats = this.createRandomTree(12)
        
    }

    draw_tree(src, setting){
        for(let i = 0; i < setting.length; i++){
            const x = setting[i].x
            const y = setting[i].y
            src.DrawImage(`img0`, x, y, 'center')
        }
    }

    createRandomEnemy(value){
        const space = {x1:400,y1:100,x2:1700,y2:900}
        const speedb = {min:1, max: 3}
        const healthb = {min:40, max: 200}
        var obj = []
        for(let i = 0; i < value; i++){
            const x = space.x1 + Math.random() * (space.x2 - space.x1)
            const y = space.y1 + Math.random() * (space.y2 - space.y1)
            const speed = Math.round(speedb.min + Math.random() * (speedb.max - speedb.min))
            const health = Math.round(healthb.min + Math.random() * (healthb.max - healthb.min))
            obj.push({x: x, y: y, speed: speed, health: health})
        }
        return obj

    }

    createRandomTree(value){
    const space = {x1: 0, y1: 0, x2: 1920, y2: 1080};
    const obj = [];
    const band = Math.floor(value / 5); // объектов в одной полосе

    for(let i = 0; i < value; i++){
        const p = Math.min(Math.floor(i / band), 4); // полоса 0..4

        const x = space.x1 + Math.random() * (space.x2 - space.x1);
        const y = space.y1 + (p + Math.random()) * 0.2 * (space.y2 - space.y1);

        obj.push({x: x, y: y});
        }
    return obj;

    }

    restart(){
        this.player.restart()
        for(let i = 0; i < this.enemy.length; i++){
            this.enemy[i].restart()
        }
        this.pause = true
    }

    update(tick){
        if(this.pause){
        this.cf1 += 1
        if(this.df1 === this.cf1){
            this.frame.DrawImage('imgframe1',0, 0)
            this.cf1 = 0
        }
        this.player.update(tick)
        this.last = this.score
        this.score = 0
        for(let i = 0; i < this.enemy.length; i++){
            this.enemy[i].update(this.player, tick)
            this.enemy[i].hit(this.player, tick)
            this.score += this.enemy[i].dcnt
        }
        this.save_score = Math.max(this.save_score, this.score)

        for(let i = 0; i < this.grass_stats.length; i++){
            this.draw_tree(this.grass, this.grass_stats)
        }

        for(let i = 0; i < this.tree2_stats.length; i++){
            this.draw_tree(this.tree2, this.tree2_stats)
        }

        for(let i = 0; i < this.tree_stats.length; i++){
            this.draw_tree(this.tree, this.tree_stats)
        }
        if(!this.player.h.alive){
            this.pause = false
        }
    }
}
}