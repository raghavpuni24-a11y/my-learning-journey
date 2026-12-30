let age=prompt("Enter your Age : ");
if(age===null) 
    console.error("You cancelled it!!");
else{
    age.trim(); // handles "          12      " -- spaces
    if(age==="") // when just entered without entering anything
        console.log("Invalid age!!");
    // When entered a string instead of number , then Number(String) === NaN(Only when string is a set of alphabet characters, u can't typecast alphabet characters into Number )
    // Also, NaN!== NaN in JS, so to check wheth4er after trimming and typecasting it to Number, is it really NaN or not ---  isNaN(_variable_)
    else 
        if(isNaN(age)) // when entered stuff other than a number
            console.error("Please enter a number(Integer) !!")
        else
            if(age<18) 
                console.log("You are not eligible!!");
            else
                console.log("You are eligible !!")

    
}