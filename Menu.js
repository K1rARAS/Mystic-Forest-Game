class Menu{
    constructor(brush){
        this.path = './resource/fon.png'
        this.icon = './resource/icon.png'
        this.pen = brush
        this.img = new Images(this.pen)
        this.btn1 = new AniButton(this.pen, 1920/4, 1080/8+100,800,150,100,{
            'text':"Новая игра",
            'sts1':{'color':'brown','colorT':'white','location':'center'},
            'sts2':{'color':'lightblue','colorT':'black','location':'center'}})

        this.btn2 = new AniButton(this.pen, 1920/4, 1080/8*2+100*2,800,150,100,{
            'text':"Загрузить",
            'sts1':{'color':'brown','colorT':'white','location':'center'},
            'sts2':{'color':'lightblue','colorT':'black','location':'center'}})

        this.btn3 = new AniButton(this.pen, 1920/4, 1080/8*3+100*3,800,150,100,{
            'text':"Выйти",
            'sts1':{'color':'brown','colorT':'white','location':'center'},
            'sts2':{'color':'lightblue','colorT':'black','location':'center'}})

        this.btn4 = new AniButton(this.pen, 1920-1920/7, 1080/16,100,100,100,{
            'text':"x",
            'sts1':{'color':'darkblue','colorT':'white','location':'center'},
            'sts2':{'color':'lightblue','colorT':'black','location':'center'}})
        
        this.btn5 = new AniButton(this.pen, 1920-1920/7, 1080/16,100,100,100,{
            'text':"x",
            'sts1':{'color':'darkblue','colorT':'white','location':'center'},
            'sts2':{'color':'lightblue','colorT':'black','location':'center'}})

        this.btn6 = new AniButton(this.pen, 1920/2, 1080-1080/6,900,130,100,{
            'text':"Создать игру",
            'sts1':{'color':'darkblue','colorT':'white','location':'center'},
            'sts2':{'color':'lightblue','colorT':'black','location':'center'}})

        
        this.frame = new Geometry(this.pen)
        this.text = new Text(this.pen, 'black', 100)


        this.img.downloadImage('fon', this.path)
        this.img.downloadImage('icon', this.icon)

        this.win = [true, false, false]
    }

    switcher(value){
        var val = Number(value)
        var num = 0
        for(let i = this.win.length - 1; i > 0; i--){
            num = val % 10
            if(num === 0){
                this.win[i] = false
            }
            if(num === 1){
                this.win[i] = true
            }
            val /= 10
        }
    }

    update(){
        if(this.win[0]){
            this.MainWindow()
        }
        if(this.win[1]){
            this.New_Window()
        }
        if(this.win[2]){
            this.Download_Window()
        }
    }

    MainWindow(){
        this.img.DrawImage(this.img.get_key(1).key,0,0)
        this.img.DrawImage(this.img.get_key(0).key,900,200)
        this.btn1.update()
        this.btn2.update()
        this.btn3.update()
    }

    New_Window(){
        this.img.DrawImage(this.img.get_key(1).key,0,0)
        this.frame.createRoundRect(200,20,1520,1040,20,'brown')
        this.btn6.update()
        this.btn4.update()
        this.text.writeText('В разработке...', 1920/2, 1080/2, 'center')
        
    }

    Download_Window(){
        this.img.DrawImage(this.img.get_key(1).key,0,0)
        this.frame.createRoundRect(200,20,1520,1040,20,'brown')
        this.btn4.update()
        this.text.writeText('В разработке...', 1920/2, 1080/2, 'center')
    }



    moveEvent(event){
        this.btn1.Round(event)
        this.btn2.Round(event)
        this.btn3.Round(event)
        this.btn4.Round(event)
        this.btn5.Round(event)
        this.btn6.Round(event)
    }

    clickEvent(event){
        this.btn1.EventClick(event, this.switcher.bind(this),10)
        this.btn2.EventClick(event, this.switcher.bind(this),1)
        this.btn3.EventClick(event, this.print,'Сохранить и выйти')
        this.btn4.EventClick(event, this.switcher.bind(this),100)
        this.btn5.EventClick(event, this.switcher.bind(this),100)
        this.btn6.EventClick(event, swit)
    }
    
    print(text){
        console.log('Кнопка нажата ',text)
    }
    
}
