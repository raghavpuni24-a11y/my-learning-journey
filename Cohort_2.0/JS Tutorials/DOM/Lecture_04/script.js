// set-Timeout --

console.log("hello 1");
setTimeout(function () {
  console.log("hello after 5 seconds");
}, 5000);
setTimeout(function () {
  console.log("hello after 3 seconds");
}, 3000);
setTimeout(function () {
  console.log("hello after 2 seconds");
}, 2000);

let stop=setInterval(function(){
  console.log("Hello every 2 seconds")
},2000)
setTimeout(()=>{
  clearInterval(stop)
},10000)
