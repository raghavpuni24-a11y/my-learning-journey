let a=0
var h=document.querySelector("h1")


var inc=document.querySelector("#inc")

inc.addEventListener('click',function(){
    a++
    h.innerHTML=a
    h.style.color='green'
})

var dec=document.querySelector("#dec")
dec.addEventListener('click',function(){
    a--
    h.innerHTML=a
    h.style.color='red'

})