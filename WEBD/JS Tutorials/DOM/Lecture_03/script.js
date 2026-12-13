// create an element


var btn=document.querySelector('button')
var body=document.querySelector('body')
btn.addEventListener('click',function(){
    console.log('hello');
    var h1=document.createElement('h1')
    console.log(h1)
    h1.innerHTML = 'Hello From Raghav'
    body.appendChild(h1)
})

// Appending a child