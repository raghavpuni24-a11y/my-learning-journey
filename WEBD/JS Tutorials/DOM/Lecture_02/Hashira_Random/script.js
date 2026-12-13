var btn=document.querySelector('button')
var h1=document.querySelector('h1')
var box=document.querySelector('#box')
var body = document.querySelector('body')

var arr=[
    {
        name : 'Uzui Tengen',
        type : 'Sound Hashira',
        primary :'gold',
        sec :'silver'
    },
    {
        name : 'Tomioka Giyu',
        type : 'Water Hashira',
        primary :'Blue',
        sec :'darkgreen'
    },
    {
        name : 'Renguko Kyujiro',
        type : 'Flame Hashira',
        primary :'red',
        sec :'yellow'
    },
    {
        name : 'Kocho Shinobu',
        type : 'Insect Hashira',
        primary :'purple',
        sec :'black'
    },
    {
        name : 'Kanroji Mitusri',
        type : 'Love Hashira',
        primary :'pink',
        sec :'green'
    },
    {
        name : 'Tokito Muichiro',
        type : 'Mist Hashira',
        primary :'teal',
        sec :'black',
    },
    {
        name : 'Iguro Obanai',
        type : 'Serpant Hashira',
        primary :'dark blue',
        sec :'white'
    },
    {
        name : 'Shinozugawa Sanemi',
        type : 'Wind Hashira',
        primary :'White',
        sec :'Green'
    },
    {
        name : 'Himejima Gyomei',
        type : 'Stone Hashira',
        primary :'gray',
        sec :'brown'
    }
]
btn.addEventListener('click', function(){
    var num=Math.floor(Math.random()*9)

    h1.innerHTML=arr[num].name
    box.style.backgroundColor = arr[num].primary
    body.style.backgroundColor = arr[num].sec

})


