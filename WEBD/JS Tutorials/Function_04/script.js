function greet(){ // can be hoisted -- desribed below
    console.log("Hey");
}
greet();

let fnc=function(){ // this is function expression -- can't be hoisted -- refer below
    console.log("Hello");
}
fnc();

// fat arrow functions
let namaste = ()=>{
    console.log("Namaste");
}
namaste();

//rest spread operator -- when the ... is in the parameter section
let f1=function(...var1){
    console.log(var1);
} 
let var1=[1,1,2,3,4,5,6,7,8,9];
f1(var1);

console.log("Agruments objects -----------");
let info=function(name,age,sem){ // we can access the arguments without actually taking them as parameters, just check it urself
    console.log(arguments);// it returns an array called arguements, and thus, the arguments can be accessed just like array indexing
    console.log(arguments[0]); // name : Raghav 
}
info("Raghav",21,5);


// FIRST CLASS FUNCTIONS -- In js , you can pass the function itself as a parameter
// like in the f1 fnction, var1 is the spread operator parameter or var(if made) is an integer value, or can be anything from the primitives, but var can be a function itself, it will be passed as an argument and the function f2(see below) will receive it as an argument but it will only run when it will be called
// ex -- discount function 
function discountCalculator(discount){
    return function(price){
        console.log(( price*(100-discount) )/100);
    }
}
let discounter = discountCalculator(10); // discount of 10% 
discounter(200); // discount on price 200


// High order function : fnc returns or accepts another fnction like f2 is an HOF
// returning and then calling a function
function abcd(val){
    return function(){
        console.log("hey!! Its an HOF with returning function");
    }
}
abcd()(); // 2nd bracket to call the return funciton

//  CLOSURES : function which returns another function and the return function uses its parent function variable atleast once
function f3(){
    let a =21;
    return function(){
        console.log(a +" --- from the parent function f2")
    }
}
f3()();
// example -- 
function count(){
    let count=0;
    return function(){
        return count++;
    }
}
let c=count();
console.log(c());
console.log(c());
console.log(c());
console.log(c());
console.log(c()); //  c= 5 , or count =5 only for c
let d=count();
console.log(d());
console.log(d());// for d, count=2 here
console.log(c()); // here count=6 for c ,, actually the thing is despit having only 1 count var,d and c are having their separate real copies of count 


// IIFE -- make a function(), don't name it, call it right at that moment on the SAME LINE without naming it -- useful for making private variables
(function(){
    console.log("Its an IIFE function");
    let password="1234";
    console.log(password);
})();
// console.log(password); -- this will throw error of variable password is not defined

// Function and function expression hoisting 
hello(); // this is valid -- fnction statement hoisting
function hello(){
    console.log("hello")
}
/* -- this is not valid -- function expression hoisting
hello();
let hello=function(){
    console.log("Hello");
}
*/

// CALLBACK -  Callback matlab ek function jo tu doosre function ko de deta hai, ye bol ke: "apna kaam khatam karke isko chala dena." -- callback() is not a keyword, u can name the fucntion by any name
function makePizza(callMe){
    console.log("Making Pizza ...");
    callMe(); // pizza is ready, call me
}
function eat(){
    console.log("Yay !! lemme eat my pizza !");
}
makePizza(eat); // NOTE - eat is passed as function being called like eat(), 

// Closure example
function close(){
    let abc=69;
    return function start(){
        console.log("Its a closure -- "+abc);
    }
}
close()();

// setTimeout -- run the callback function after -- 
// 1] when the code after the parent function is run successfully (if the code is heavily looped, the callback function will run after the code is run completely ) and 
// 2]  after the completion of parent function's block code
// DON'T USE THE BRACKETS IN SETTIMEOUT TO CALL THE FUNCTION
function makePasta(eatPasta){
    console.log("Making pasta ...");
    setTimeout(eatPasta,3000) ; // eatPasta will run after 3 sec or 3000 milliseconds
    // In setTimeout, fucntion is not called by brackets(), just its name is defined
}
function eatPasta(){
    console.log("Yay !! lemme eat my pasta");
}
makePasta(eatPasta);
console.log("Line 1: scrolling reels");
console.log("Line 2: replying to texts");
console.log("Line 3: watching a match");
console.log("Line 4: charging phone");
 
// we can also pass an obj as an argument in the function
console.log("Passing obj as an argument ") 
function callingObj1(obj){
    console.log(obj);
    for(let key in obj){
        console.log(key +" -- "+ obj[key]);
    }
}
callingObj1({name:"Raghav",age:21});

// Alternatively, define the obj in the argument and then use the keys in destructurized way, in the parameter in the function, but the variables should be in {..} as destructuring requires {..} brackets 
function callingObj2({name,age}){
    // console.log(obj);
    // for(let key in obj){
    //     console.log(key +" -- "+ obj[key]); ------ u can only use this when ur parameter is defined as the obj, not by destructured variabless
    // }
    console.log(name +" - "+age);
}
callingObj2({name:"Raghav",age:21});

()=>{
    console.log("Its a fat arrow function");
}




