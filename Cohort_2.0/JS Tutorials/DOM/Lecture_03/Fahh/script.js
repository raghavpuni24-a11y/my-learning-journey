let btn = document.getElementById("btn");
let main=document.querySelector("main")
// let faah=new Audio("fahh.mp3")
let faah=new Audio("anime-ahh.mp3")

btn.addEventListener("click", () => {
  faah.currentTime = 0; // rewind, so fast clicks restart it
  faah.cloneNode().play();

  var box = document.createElement("div");
  box.style.height='50px'
  box.style.width='50px'
  box.style.position='absolute'

  let r = Math.floor(Math.random()*256)
  let g = Math.floor(Math.random()*256)
  let b = Math.floor(Math.random()*256)

  box.style.backgroundColor= `rgb(${r},${g},${b})`
  box.style.boxShadow=`0px 0px 20px rgb(${r},${g},${b})`
  box.style.borderRadius='50'+'%'

  let opacity=Math.random()+0.3
  box.style.opacity= `${opacity}`

  let x=Math.random()*100;
  box.style.left=x+'%'

  let y=Math.random()*100;
  box.style.top=y+'%'

  main.appendChild(box)
});
