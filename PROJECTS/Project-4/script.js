const randomColor = function(){
    const hex= '0123456789ABCDEF'
    let color = "#"
    for(i=0 ; i<6 ; i++){
        color += hex[Math.floor(Math.random()*16)]
    }
    return color
}
let intervalIt
const startChangingColor = function(){
    if(!intervalIt){
        intervalIt = setInterval(changeColor,1000)
    }

     

    function changeColor(){
        document.body.style.backgroundColor = randomColor()
    }
}

const stopColor = function(){
    clearInterval(intervalIt)
    intervalIt = null
}

document.querySelector('#start').addEventListener('click',startChangingColor)

document.querySelector('#stop').addEventListener('click',stopColor)