var a = 12; // global scoped
// VAR : 
// wndow mein add hota h -- function scoped hota h - can be redeclared and will not generate error
// doesnot respects blocks
// Function scoped var
function abcd(){
    if(true){
        var b=19;  // function scoped
        // ideally , var b should only be used in the if codn block but in js, this var b can be used anywhere in the function abcd  which is fnction scoped
    }
}

let c=13; 
c=9; // can be reassigned but not redeclared like var
// LET  : block scoped
{
    let d=10; // block scoped
}

// TEMPORAL DEAD ZONE -- only in let and const
console.log(e); // at this line the js knows that at  line 23, let e is decalred but it will give error that it can't use it at this line -- Can't access e before initialization

let e=14;

// HOISTING iMPACT PER TYPE -- Hoisting -- whenever declared a variable in js, it gets divided into 2 parts - the declaration part sits at the top and initializatoin part sits on the same line -- that's why var don't react on TDZ property 
// ex var a = 12
 // hoisting : 
 // var a = undefined 
 // a = 12

