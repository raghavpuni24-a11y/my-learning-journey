
let heart = document.querySelector("#heart");
let img = document.querySelector("img");
let timers = [];

img.addEventListener("dblclick", function () {
  // cancel leftover timers from the previous click
  timers.forEach(clearTimeout);
  timers = [];

  // reset instantly (no animation)
  heart.style.transition = "none";
  heart.style.opacity = "0";
  heart.style.transform = " translate(-50%,-50%) scale(0) rotate(0deg) ";
  heart.offsetWidth; // forces the reset to apply before animating

  // pop-in
  heart.style.opacity = "1";
  heart.style.transform = " translate(-50%,-50%) scale(1) rotate(0deg) ";
  heart.style.transition = "all cubic-bezier(.82,.8,.45,1.28) 0.3s";

  // slide-up and fade out
  timers.push(
    setTimeout(function () {
      heart.style.transition = "all cubic-bezier(.82,.8,.45,1.28) 0.5s";
      heart.style.transform = " translate(-50%,-450%) scale(1) rotate(270deg) ";
      heart.style.opacity = "0";
    }, 800)
  );

  timers.push(
    setTimeout(function () {
      heart.style.transform = " translate(-50%,-50%) scale(0) rotate(0deg) ";
      heart.style.opacity = 0;
    }, 1200)
  );

  timers.push(
    setTimeout(function () {
      heart.style.transform = " translate(-50%,-50%) scale(0) rotate(0deg) ";
    }, 1400)
  );
});
