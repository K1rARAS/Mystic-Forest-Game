class Rmenu{
    constructor(brush){
        this.V = 'Победа'
        this.L = 'Поражение'
        this.D = 'Ничья'
        this.pen = brush
        this.scoreM = [0,0,0,0,0]
        this.cur = this.L
        this.frame = new Geometry(brush)
        this.text = new Text(this.pen, 'black', 100)

        this.btn1 = new AniButton(this.pen, 1920/2 - 1920/6, 1080 - 1080/8,600,150,100,{
            'text':"Вернуться",
            'sts1':{'color':'black','colorT':'white','location':'center'},
            'sts2':{'color':'lightblue','colorT':'black','location':'center'}})

        this.btn2 = new AniButton(this.pen, 1920/2 + 1920/6, 1080 - 1080/8,600,150,100,{
            'text':"Заново",
            'sts1':{'color':'black','colorT':'white','location':'center'},
            'sts2':{'color':'lightblue','colorT':'black','location':'center'}})
    }
    update_score(value){
        this.scoreM[0] = this.scoreM[1] 
        this.scoreM[1] = this.scoreM[2]
        this.scoreM[2] = this.scoreM[3]
        this.scoreM[3] = this.scoreM[4]
        this.scoreM[4] = value
    }

    moveEvent(event){
        this.btn1.Round(event)
        this.btn2.Round(event)
    }

    clickEvent(event){
        this.btn1.EventClick(event, () => {rebuild(); set_swit(0)})
        this.btn2.EventClick(event, () => {restart(); set_swit(1)})
    }

    print(){
        console.log('Функция пока недоступна')
    }

    scs(value,fy){
        this.text.resizeText(50)
        this.text.recolor('black')
        this.frame.createRoundRect(1920/2,260 + 90 * fy,1220,50,20,'white','center')
        this.text.writeText(value, 1920/2, 260 + 90 * fy, 'center')
    }

    update(){
        if(this.scoreM[3] > this.scoreM[4]){
            this.text.resizeText(100)
            this.text.recolor('red')
            this.cur = this.L
        }
        if(this.scoreM[3] < this.scoreM[4]){
            this.text.resizeText(100)
            this.text.recolor('green')
            this.cur = this.V
        }
        if(this.scoreM[3] === this.scoreM[4]){
            this.text.resizeText(100)
            this.text.recolor('blue')
            this.cur = this.D
        }
        this.frame.createRoundRect(200,20,1520,1040,20,'brown')
        
        this.text.writeText(this.cur , 1920/2,90, 'center')

        this.frame.createRoundRect(1920/2,1080/2 - 1080/12 , 1300, 100 * this.scoreM.length,20, 'black','center')

        this.text.writeText('Результаты: ',1920/2,200,'center')

        for(let i = this.scoreM.length - 1; i >= 0; i--){
            this.scs(this.scoreM[i], this.scoreM.length - 1 - i)

        this.btn1.update()
        this.btn2.update()
        }
    }
}