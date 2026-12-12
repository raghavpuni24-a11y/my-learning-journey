let name =prompt("What is your name? ");
alert(`hello ${name} !! `);

let age=prompt("Enter your age : ");
console.log(typeof(age)); // String --  should be a number but is a string

let sem=+prompt("Enter your Semester : "); // + will change it to number
// or --sem=Number(sem);
// or -- 
console.log(typeof(sem)); // Number
