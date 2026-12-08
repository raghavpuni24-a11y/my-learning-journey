// primitives -- real copy  -- b mein koi change a mein change nhi krega 
// string, null, boolean, undefined, number, symbol, bigint
// symbol - unique, immutable value - library uniqye fields


// reference -- object ka reference milta h -- b mein koi chnange a mein change krega
// arrays[], objects{} and functions() 

// -----------------------------
// SYMBOL----
let uid1 = Symbol(101);
let uid2 = Symbol(101);
// uid1===uid2 -- false

// NUMBER ----
console.log(Number.MAX_SAFE_INTEGER) // the safest max integer value in js, after this, precision case occurs
// to prevent this : we have bigint 

// BIGINT - 
let a=9007199254740991n;
console.log(a+4n);

// ARRAYS
let b =[1,2,3];
let c=b;
c.pop();

// DYNAMIC TYPING - no static typing , we can change the data type of the variables at any time
let d=12;
d=true;
d="lol";
d="null";
d=[];
d=undefined;

// TYPE COERCION(== vs  ===) - concept in which ur one type gets converted automatically to another
// 1 + "5" is "15" not 6 b/c + is used for cancatenation
// but "5"-1 is 4

// truthy and Falsy Values -- by !!object
// --> Falsy : false, 0, "", null, NaN, undefined, document.all
// --> Truthy : rest all are true
// NaN : Failed operation is a NaN  ex : 2*"raghav" = NaN
  
