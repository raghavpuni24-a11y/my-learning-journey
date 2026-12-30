let p=document.querySelector("p")
let characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
let text=p.innerText

p.addEventListener("mouseenter",()=>{
    let str=text.split('').map((char,index)=>{
        return characters.split('')[Math.floor(Math.random()*52)]
    });
    console.log(str)
})