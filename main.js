// переменные с кнопками и картинки
let cat = document.querySelector("#imgCat")

let normal = document.querySelector("#foodNormal")
let impresiv = document.querySelector("#foodImpresiv")
let shit = document.querySelector("#foodShit")

let feed = document.querySelector("#feed")
let restart = document.querySelector("#restart")

// переменная для switch case
let change = null

// переменный для смены стилей
let header = document.querySelector("header")
let h1 = document.querySelector("h1")
let btns = document.querySelector(".feed")
let rest = document.querySelector(".restart")

//Изменение картинки при нажатии на кнопки.
normal.onclick = () => {
    // меняем картинку
    cat.src = "/Imegs/Cat_img/normal/cat_defolt_food.png"
    change = 'normal'

    // меняем цветовую палитру
    document.body.style.backgroundColor = "rgb(255, 247, 214)"

    btns.classList.remove("little_love_button")
    rest.classList.remove("little_love_button")
    header.classList.remove("little_love_header")
    h1.classList.remove("little_love_h1")

    header.classList.remove("little_shit_header")
    h1.classList.remove("little_shit_h1")
    btns.classList.remove("little_shit_button")
    rest.classList.remove("little_shit_button")

    // убираем второе изменение стилей
    header.classList.remove("love_header")
    h1.classList.remove("love_h1")
    btns.classList.remove("love_button")
    rest.classList.remove("love_button")

    header.classList.remove("shit_header")
    h1.classList.remove("shit_h1")
    btns.classList.remove("shit_button")
    rest.classList.remove("shit_button")

}

impresiv.onclick = () => {
    // меняем картинку
    cat.src = "/Imegs/Cat_img/good/cat_love_food.png"
    change = 'love'

    // меняем цветовую палитру
    document.body.style.backgroundColor = "rgb(254, 214, 255)"
    btns.classList.add("little_love_button")
    header.classList.add("little_love_header")
    h1.classList.add("little_love_h1")
    rest.classList.add("little_love_button")

    btns.classList.remove("little_shit_button")
    header.classList.remove("little_shit_header")
    h1.classList.remove("little_shit_h1")
    rest.classList.remove("little_shit_button")

    // убираем второе изменение стилей
    header.classList.remove("love_header")
    h1.classList.remove("love_h1")
    btns.classList.remove("love_button")
    rest.classList.remove("love_button")

    header.classList.remove("shit_header")
    h1.classList.remove("shit_h1")
    btns.classList.remove("shit_button")
    rest.classList.remove("shit_button")
    
}

shit.onclick = () => {
     // меняем картинку
    cat.src = "/Imegs/Cat_img/meh/cat_sikc_food.png"
    change = 'sick'

    // меняем цветовую палитру
    document.body.style.backgroundColor = "rgba(214, 255, 223, 1)"
    btns.classList.add("little_shit_button")
    header.classList.add("little_shit_header")
    h1.classList.add("little_shit_h1")    
    rest.classList.add("little_shit_button")

    btns.classList.remove("little_love_button")
    header.classList.remove("little_love_header")
    h1.classList.remove("little_love_h1")
    rest.classList.remove("little_love_button")

    // убираем второе изменение стилей
    header.classList.remove("love_header")
    h1.classList.remove("love_h1")
    btns.classList.remove("love_button")
    rest.classList.remove("love_button")

    header.classList.remove("shit_header")
    h1.classList.remove("shit_h1")
    btns.classList.remove("shit_button")
    rest.classList.remove("shit_button")

}

feed.onclick = () => {
    if (change == "love") {

        // меняем картинку
        cat.src = "/Imegs/Cat_img/good/cat_love_eat.png"

        // добавлем на новые
        document.body.style.backgroundColor = "rgb(255, 91, 214)"
        btns.classList.add("love_button")
        header.classList.add("love_header")
        h1.classList.add("love_h1")
        rest.classList.add("love_button")

         // Убираем старые классы
        header.classList.remove("little_love_header")
        h1.classList.remove("little_love_h1")
        btns.classList.remove("little_love_button")
        rest.classList.remove("little_love_button")

    }

    else if (change == "sick") {

        cat.src = "/Imegs/Cat_img/meh/cat_sikc_eat.png"
        
        document.body.style.background = "rgba(63, 206, 82, 1)"
        header.classList.add("shit_header")
        h1.classList.add("shit_h1")
        btns.classList.add("shit_button")
        rest.classList.add("shit_button")

        btns.classList.remove("little_shit_button")
        header.classList.remove("little_shit_header")
        h1.classList.remove("little_shit_h1")
        rest.classList.remove("little_shit_button")
    }

    else if (change == "normal") {
        cat.src = "/Imegs/Cat_img/normal/cat_defolt_eat.png"
    }
}

restart.onclick = () => {

    change = null

    cat.src = "/Imegs/Cat_img/cat_defolt.png"

    document.body.style.backgroundColor = "rgb(255, 247, 214)"

    btns.classList.remove("little_love_button")
    header.classList.remove("little_love_header")
    h1.classList.remove("little_love_h1")
    rest.classList.remove("little_love_button")

    header.classList.remove("little_shit_header")
    h1.classList.remove("little_shit_h1")
    btns.classList.remove("little_shit_button")
    rest.classList.remove("little_shit_button")

    header.classList.remove("love_header")
    h1.classList.remove("love_h1")
    btns.classList.remove("love_button")
    rest.classList.remove("love_button")

    header.classList.remove("shit_header")
    h1.classList.remove("shit_h1")
    btns.classList.remove("shit_button")
    rest.classList.remove("shit_button")

}