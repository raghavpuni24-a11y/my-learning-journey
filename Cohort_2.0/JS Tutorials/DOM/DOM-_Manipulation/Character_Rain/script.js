let p=document.querySelector("p")
let characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
let text=p.innerText
let rain
p.addEventListener("mouseenter",()=>{
    clearInterval(rain) // stop any old timer
    let iteration =0 // progress timer -- means 0 real letters are locked in yet
    let step = text.length / (4000/50)
    rain=setInterval(()=>{
        let str=text.split('').map((char,index)=>{
            return characters.split('')[Math.floor(Math.random()*52)]
        }).join("")
        p.innerHTML=str
    },50)

})
p.addEventListener("mouseleave",()=>{
    clearInterval(rain)
    p.innerText=text
    })