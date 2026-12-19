class Creature {
     constructor(x, y, speed,walls ,  brush){
        this.x = x
        this.y = y
        this.r = 20
        this.pen = brush
        this.speed = speed
        this.walls = walls
        this.math = new VectorMath()
        this.col = new Collision()
        this.geo = new Geometry(this.pen)
        this.h = new Health(this.pen, 100, 50)
        this.command = {'w':false,'s':false,'a':false,'d':false}
        this.op = ['w','s','a','d']
        this.activation = true
        this.save = {x:x, y:y, s:speed}
        this.first = true
        this.tick_counter = 0

        this.power = 20
        this.d = 50
        this.c = 0

        this.last_anim = 0

        this.to = new AnimationImage(this.pen,['.\\resource\\player_obj_to_s.png','.\\resource\\player_obj_to_r.png','.\\resource\\player_obj_to_r2.png'],8)
        this.from = new  AnimationImage(this.pen,['.\\resource\\player_obj_from_s.png','.\\resource\\player_obj_from_r.png','.\\resource\\player_obj_from_r2.png'],8)
        this.right = new  AnimationImage(this.pen,['.\\resource\\player_obj_right_s.png','.\\resource\\player_obj_right_r.png','.\\resource\\player_obj_right_r2.png'],8)
        this.left = new  AnimationImage(this.pen,['.\\resource\\player_obj_left_s.png','.\\resource\\player_obj_left_r.png','.\\resource\\player_obj_left_r2.png'],8)
     }

     switcher(val){
        this.command[this.op[val % 10]] = (val < 10);
     }

     hit(enemys){
      for(let i = 0; i < enemys.length; i++){
         const enemy = enemys[i]
         const dx = enemy.x - this.x
         const dy = enemy.y - this.y
         const len = Math.sqrt(dx * dx + dy * dy)

         if(len < 75 && this.c === this.d){
            enemy.h.hit(this.power)
         }
      }
     }

     move(){
         var dx = 0, dy = 0;
        if (this.command['w']) dy -= this.speed;
        if (this.command['s']) dy += this.speed;
        if (this.command['a']) dx -= this.speed;
        if (this.command['d']) dx += this.speed;


        if (dx !== 0 || dy !== 0){
            var len = Math.sqrt(dx * dx + dy * dy);
            this.x += (dx / len) * this.speed;
            this.y += (dy / len) * this.speed;
        }

        const hit = this.walls && this.walls.check_walls(this);
         if (hit){
        const p = this.col.PushOut({x: this.x, y: this.y},
                                   hit.normal, hit.penetration);
        this.x = p.x;
        this.y = p.y;

        } 

     }

     move_anim(tick){
      if(!this.activation){
         this.geo.createCircle(this.x, this.y, this.r, 'green','center')
         
      }
      const keyses = [
         {key:'w',action:this.from},
         {key:'s',action:this.to},
         {key:'a',action:this.left},
         {key:'d',action:this.right}
      ]
      if(this.first){
         keyses[1].action.anim_true()
         this.tick_counter += 1
         this.last_anim = keyses[1].action
         if(this.tick_counter === 10){
            this.first = false
         }

      }

      if(this.activation){
      
         for(let i = 0; i < keyses.length;i++){
            if(this.command[keyses[i].key]){
               keyses[i].action.anim_true()
               keyses[i].action.timer(tick)
               this.last_anim = keyses[i].action
            }
            else{
               keyses[i].action.reset(this.x ,this.y,'center')
               keyses[i].action.anim_false()
            }
         }
      }

      

     }

     reHit(){
      if(this.c + 1 <= this.d){
         this.c += 1
      }
     }

     restart(){
      this.h.current = this.h.max
      this.h.alive = true
      this.x = this.save.x
      this.y = this.save.y
     }

     update(tick){
        this.move()
        this.move_anim(tick)
        this.last_anim.draw(this.x,this.y,'center')
        this.h.update(this.x, this.y)
        this.reHit()
     }

}

class Enemy {
   constructor(x, y, speed, health, walls, brush){
      this.x = x
      this.y = y
      this.r = 20
      this.pen = brush
      this.speed = speed
      this.walls = walls

      this.save = {x: x, y: y, speed: speed, health: health}

      this.col = new Collision()
      this.geo = new Geometry(this.pen)
      this.math = new VectorMath()

      this.h = new Health(brush, health, 50)

      this.new_x = this.x
      this.new_y = this.y
      this.old_x = this.x
      this.old_y = this.y

      this.activation = true

      this.tick_counter = 0
      this.first = true

      this.duration = 130
      this.count = 0
      this.power = 10
      this.radius_attack = 50
      this.AGGRO_RADIUS = 200

      this.dcnt = 0

      this.crelive = 0
      this.vrelive = 500

      this.last_anim = null

      this.upgrade_k = 1.5

      this.to = new AnimationImage(this.pen,['.\\resource\\enemy_obj_to_s.png','.\\resource\\enemy_obj_to_r.png','.\\resource\\enemy_obj_to_r2.png'],15)
      this.from = new  AnimationImage(this.pen,['.\\resource\\enemy_obj_from_s.png','.\\resource\\enemy_obj_from_r.png','.\\resource\\enemy_obj_from_r2.png'],15)
      this.right = new  AnimationImage(this.pen,['.\\resource\\enemy_obj_right_s.png','.\\resource\\enemy_obj_right_r.png','.\\resource\\enemy_obj_right_r2.png'],15)
      this.left = new  AnimationImage(this.pen,['.\\resource\\enemy_obj_left_s.png','.\\resource\\enemy_obj_left_r.png','.\\resource\\enemy_obj_left_r2.png'],15)
   }


   fallow(player){
      var dx = player.x - this.x;
      var dy = player.y - this.y;
      const dist = this.math.TPifogora(dx, dy);

      const AGGRO_RADIUS = this.AGGRO_RADIUS

      if (dist < AGGRO_RADIUS) {
        this.chasing = true;
      }
    
      if (dist > AGGRO_RADIUS * 1.5) {
        this.chasing = false;
      }

      if (this.chasing && dist > 1) {
        this.x += (dx / dist) * this.speed;
        this.y += (dy / dist) * this.speed;

        this.new_x = this.x
        this.new_y = this.y
      }

      const hit = this.walls && this.walls.check_walls(this);
      if (hit){
        const p = this.col.PushOut({x: this.x, y: this.y},
                                   hit.normal, hit.penetration);
        this.x = p.x;
        this.y = p.y;
      }
   }

   hit(player, tick){
      if(this.h.alive){
         const dx = player.x - this.x
         const dy = player.y - this.y
         const len = Math.sqrt(dx * dx + dy * dy)
         if(len < this.radius_attack){
            this.count += 1
         }
         if(len > this.radius_attack && this.count >= 0){
            this.count -= 1
         }
         if(this.count === this.duration){
            this.count = 0
            player.h.hit(this.power)
         }
      }

   }

   anim_move(tick){
      var move = {'w':false,'s':false,'a':false,'d':false}
      const move_key = ['w','s','a','d']

      if(this.old_x - this.new_x > 0){
         move[move_key[2]] = true
      }
      else{move[move_key[2]] = false}
      if(this.old_x - this.new_x < 0){
         move[move_key[3]] = true
      }
      else{move[move_key[3]] = false}
      if(this.old_y - this.new_y > 0){
         move[move_key[0]] = true
      }
      else{move[move_key[0]] = false}
      if(this.old_y - this.new_y < 0){
         move[move_key[1]] = true
      }
      else{move[move_key[1]] = false}

      this.old_x = this.new_x
      this.old_y = this.new_y

      if(!this.activation){
         this.geo.createCircle(this.x, this.y, this.r, 'red','center')
      }
      const keyses = [
         {key:'w',action:this.from},
         {key:'s',action:this.to},
         {key:'a',action:this.left},
         {key:'d',action:this.right}
      ]
      if(this.first){
         keyses[1].action.anim_true()
         this.tick_counter += 1
         this.last_anim = keyses[1].action
         if(this.tick_counter === 10){
            this.first = false
         }

      }
      
      if(this.activation){
      
         for(let i = 0; i < keyses.length;i++){
            if(move[keyses[i].key]){
               keyses[i].action.anim_true()
               keyses[i].action.timer(tick)
               this.last_anim = keyses[i].action
            }
            else{
               keyses[i].action.reset(this.x ,this.y,'center')
               keyses[i].action.anim_false()
            }
         }
      }

   }

   upgrade_stat(){
      this.h.upgrade_hp(this.h.max * this.upgrade_k)
      this.h.alive = true
      this.radius_attack *= this.upgrade_k
      this.power *= this.upgrade_k
      this.AGGRO_RADIUS *= this.upgrade_k

   }
   restart(){
      this.h.max = this.save.health
      this.h.current = this.save.health
      this.x = this.save.x
      this.y = this.save.y
      this.count = 0
      this.power = 10
      this.radius_attack = 50
      this.AGGRO_RADIUS = 200
      this.upgrade_k += 0.01
   }

   update(player, tick){
      if(this.h.alive){
        this.fallow(player)
        this.anim_move(tick)
        this.last_anim.draw(this.x, this.y, 'center')
        this.h.update(this.x, this.y)
      }

      if(!this.h.alive){
         if(this.crelive === 0){this.dcnt += 1}
         this.crelive += 1
         if(this.crelive === this.vrelive){
            this.crelive = 0
            this.upgrade_stat()
         } 
      }
     }
}

class Wall{
   constructor(){
      this.walls = []
      this.col = new Collision()
   }

   create(x1, y1, x2, y2){
      this.walls.push({p1:{x:x1, y: y1}, p2:{x: x2, y:y2}})
   }

   check_walls(obj){
      for(let i = 0; i < this.walls.length; i++){
         const w = this.walls[i]
         const hit = this.col.CircleVsSegment(
            {x: obj.x, y: obj.y}, obj.r, w.p1, w.p2
         )
         if(hit) return hit
      }
      return null
   }
}

class Health{
   constructor(brush, max, width){
      this.pen = brush
      this.max = max
      this.width = width
      this.current = max
      this.alive = true

      this.fy = 125

      this.geo = new Geometry(brush)

   }

   draw(x, y){
      this.geo.createRect(x , y - this.fy,this.width,6,'red','center')
      this.geo.createRect(x , y - this.fy, (this.current / this.max) * this.width,6,'green','center')
   }

   hit(value){
      this.current -= value
      if(this.current <= 0){
         this.alive = false
         this.current = 0
      
      }
   }

   regenerate(value){
      if((this.current + value) < this.max){
         this.current += value
      }
   }

   upgrade_hp(value){
      this.max += value
      this.current = this.max
   }

   update(x, y){
      this.draw(x, y)
   }
}

