//  Math.random() - gives a random decimal value between 0 and 1
var a=Math.random() * 100;
var b=Math.floor(a)
console.log(b)
// or just 
var c=Math.floor(Math.random()*100)
console.log(c);

// box color - r,g,b
var btn=document.querySelector('button')
var box1=document.querySelector('#box')

btn.addEventListener('click', function(){
    let r=Math.floor(Math.random()*256)
    let g=Math.floor(Math.random()*256)
    let b=Math.floor(Math.random()*256)

    box1.style.backgroundColor = `rgb(${r}, ${g}, ${b})`
})
