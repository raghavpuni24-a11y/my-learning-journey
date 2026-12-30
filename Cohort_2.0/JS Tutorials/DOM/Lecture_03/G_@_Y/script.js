let btn = document.getElementById("btn");
let main=document.querySelector("main")
let faah=new Audio("G@y.mp3")

btn.addEventListener("click", () => {
  faah.currentTime = 0; // rewind, so fast clicks restart it
  faah.cloneNode().play();

  var h1 = document.createElement("h1");
  h1.innerHTML='GAY'

  let f_size = Math.floor(Math.random()*100)
  h1.style.fontSize=`${f_size}px`

  let f_w = Math.floor(Math.random()*1000)
  h1.style.fontSize=`${f_w}`

  h1.style.position='absolute'

  let r = Math.floor(Math.random()*256)
  let g = Math.floor(Math.random()*256)
  let b = Math.floor(Math.random()*256)

  h1.style.color= `rgb(${r},${g},${b})`

  let opacity=Math.random()+0.3
  h1.style.opacity= `${opacity}`

  let x=Math.random()*100;
  h1.style.left=x+'%'

  let y=Math.random()*100;
  h1.style.top=y+'%'

  let deg=Math.random()*360
  h1.style.rotate = `${deg}deg`

  main.appendChild(h1)
});
