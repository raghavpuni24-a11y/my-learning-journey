// DOM 4 PILLARS
/*
1] Selection of an Element
2] Changing HTML
3] Changing CSS
4] Event listeners

*/

//  QUERY SELECTORS
var h1 = document.querySelector("h1"); // if selecting by id - # is mandatory
console.log(h1);

// h1.innerHTML='Hello has been changed to Hye by InnerHTML'
// console.log(h1)

// CHANGING CSS/HTML ELEMENT, style keyword is a must for it
// h1.style.backgroundColor='red'
h1.style.color = "white";

var box1 = document.querySelector("#box1");
box1.innerHTML = "This is a box";
box1.style.backgroundColor = "lightpink";
box1.style.color = "black";

// EVENT LISTENER
box1.addEventListener("click", function () {
  console.log("Ohh you clicked that box -- take this hello from me");
});

var btn = document.querySelector("button");
btn.style.backgroundColor = "crimson";
btn.addEventListener("click", function () {
  console.log("Have a good day");
  h1.innerHTML = "I am Doctor Strange";
  h1.style.color = "Red";
  h1.style.fontSize = "50px";
  h1.style.fontFamily = "helvetica";
});

// QS - selecting id element
var h2 = document.getElementById("head1");
h2.style.color = "green";

// QS - selecting all elements at once
var all = document.querySelectorAll("h2");
all.innerHTML = "Hey it has been changed by ALL";
console.log(all);
