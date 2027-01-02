let box = document.querySelector("body");
let aud = new Audio("./Bhojyam.mp3");
// let aud = new Audio("./fahh.mp3");

box.addEventListener("mousemove", (e) => {
  // console.log(e.clientX, e.clientY)
  box.style.setProperty("--x", e.clientX + "px");
  box.style.setProperty("--y", e.clientY + "px");
  if (!box.classList.contains("revealed")) {
    box.style.setProperty("--r", "50px");
  }
});
box.addEventListener("click", (e) => {
  box.style.setProperty("--x", e.clientX + "px");
  box.style.setProperty("--y", e.clientY + "px");
  box.classList.toggle("revealed");
  aud.play();
});
