let box=document.querySelector(".box")
let body=document.querySelector("body")
let img=document.querySelector("img")
let main=document.querySelector("main")

box.addEventListener("mouseenter",function(){
    console.log("Mouse Entered")
    box.style.backgroundColor = "black"
    body.style.backgroundColor="pink"
})
box.addEventListener("mouseleave",function(){
    console.log("Mouse Left")
    body.style.backgroundColor = "black"
    box.style.backgroundColor="pink"
})

main.addEventListener("mousemove",function(val){
    img.style.left=val.x+"px"
    img.style.top=val.y+"px"
})

var  aud=new Audio('./fahh.mp3')
document.body.addEventListener('keydown',function(val){
    if(val.code==='KeyL'){
        aud.play()
    }
})

