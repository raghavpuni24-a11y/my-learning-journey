let std={
    name:"Raghav",
    age:20,
    branch:"AIDS",
    sem:5,
    subject:{ // object nesting
        dept:"TOC",
        tnp:"Verbal",
    }
};
// OR
let obj=new Object();
console.log("hey");
std.age; // this will just find the age key , but will not reassign it like; and will not print it
std['age'];// or like this

let naam="name";
std.naam; // this will just access the value of key name but not reassign it
std[naam]; // now try to check std[naam] in console --- not std.naam!!!!

// deep-access , nesting,
console.log(std.subject.dept);
//  object-destructing -- store that value of subject in tnp variable(Should be exact same name as declred in the object)
let {tnp}=std.subject; // obj-destructuring mein jo key chahiye hoti h usi key ka exact same name likhte h aur access ke side mein us key ka parent obj tak hi likhte h
console.log("Destructuring -- "+ tnp);
let {dept}=std.subject;
console.log(dept);

console.log("LOOPING  :----------------------------");

// 1] for-in loop
console.log("For --------- in -------- loop");
for(let key in std){  // key is just var, so can take any name
    console.log(key+" -- "+std[key]); // for the keys and their respective values
    // key for the keys &&&=== std[key] for their repective values
}

// 2] Objects.keys(object) -- makes an array of all the keys 
console.log("Object.keys() -- ");
console.log(Object.keys(std));

// 3] Object.entries(object) -- makes several arrays containing the key-value pair in each one
console.log("Object.entries() -- ") 
console.log(Object.entries(std));

// SPREAD OPERATOR for objects 
console.log("Spread Operator------");
let std1={...std}; // despite using spread operator, only the parent keys are real copies to the std1 but the key-as-object( subject's) child keys are passed as reference and any change on them is reflected back in the std obj itself --> ex;

std1.subject.tnp="Aptitude";
console.log(std1.subject.tnp); // Aptitude
console.log(std.subject.tnp); // Aptitude -- but why!! b/c the grandchild keys are referenced back there....

// to prevent this : DEEP CLONING
// JSON.stringify(obj) --- convert the whole obj into separate strings
// JSON.parse(obj) -- converts the stringified obj back to real obj
// when u destructrize this obj, all the nested objects are passea as real copies too
let std2=JSON.parse(JSON.stringify(std)); // parse -- string then into object 
std2.subject.tnp="Java";
console.log(std2.subject.tnp); // java
console.log(std1.subject.tnp); // Aptitude

// OPTIONAL CHAINING -- if there is a typo in std.name as std.names then it will throw an error on the console, to prevent this, the ? is used , if the searched key is not present there or updated later, it will just give o/p as undefined -- error is only thrown if u hit a typo in the last key's parent obj or its hierarchical objects, otherwise normally it gives undefined
// console.log(std.subjects.tnp); ------- this will throw an error so; 
console.log(std?.subjects?.tnp);  // undefined

// If you want to store a variable's value in an object
let sur_Name="last_name";
let std3={
    "na-me":"Raghav",
    age:20,
    branch:"AIDS",
    sem:5,
    subject:{ // object nesting
        dept:"TOC",
        tnp:"Verbal",
    },
    [sur_Name]:"Parashar",
}; // now check std3 and see the last_name key in the object
console.log(std3.sur_Name);  // it will give undefined
console.log(std3[sur_Name]);  // it will give Parashar

// to access na-me, as -  can only be used in a string, so... use std3["na-me"]
console.log(std3["na-me"]);
// destructuring na-me into  a variable firstName
let {"na-me":firstName}=std3; // no need to write std3.["na-me"] as it already referenced in the declaration side
console.log(firstName);

// To access key and values in k-v form by Object.entries() 
Object.entries(std3).forEach(function(val){
    console.log(val[0]+ " : "+val[1]); // output will be same but only the formatting will be different
});

// freeze property - u can't change the fields of the obj after freezing it 
Object.freeze(std3); // now try to change it, it won't happen -- netiher can add nor can remove or update
std3.age=69;

// seal property -- e can update or remove the existing properties but can't add new ones
let std4={
    name:"Raghav",
    age:20,
    branch:"AIDS",
    sem:5,
};
Object.freeze(std4);
std4.name="Prince";// this is valid 
std4.subject ="M-3"; // this will not reflect 

 







