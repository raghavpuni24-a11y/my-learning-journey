// Arithmetic, Comparison, logical, assignment, unary, ternary

// ARITHMETIC : + - * / % **(exponentiation)
// COMPARISON :   ==, ===, !=, !==, <=, >=,

//TRICK 

// +"5" = 5 
// +"raghav" = NaN

// QURIKS - Typeof
/* 
typeof(null) =object
[] = object
()=object
NaN = number
--- to prevent this typeof quirks, we have instance of 
*/

// INSTANCE OF
/*
let a =[]
typeof(a); -- object 
a instanceof Array; -- true
a instanceof Object; -- false
 */
let a = +prmpt("Give a number : "); // + will convert the string prompt into an Integer value -- other methods : parseInt("12"), Number("12") 
console.log(a**5);