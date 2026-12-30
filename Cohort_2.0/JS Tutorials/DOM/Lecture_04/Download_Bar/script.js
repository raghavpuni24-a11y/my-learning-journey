let btn =document.querySelector('button')
let grow=0
let h=document.querySelector('h1')
let gr=document.querySelector('.green')
btn.addEventListener('click', ()=>{
    btn.style.pointerEvents='none'
    let a =setInterval( ()=>{
    grow++;
    h.innerHTML=grow+'%'
    gr.style.width=grow+'%'
    },50)

    setTimeout(() => {
      clearInterval(a)
      btn.innerHTML='Downloaded'
      btn.style.opacity=0.5
    }, 5000);

})