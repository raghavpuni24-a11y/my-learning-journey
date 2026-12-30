let arr=[1,2,3,4,5]; 
// OR
let names=new Array();
// push, pop
arr.shift(); // removes value from the front
console.log(arr);
arr.unshift(10); // add 10 from the front
console.log(arr);

arr.splice(2,1); // read as remove x=1 value(s) from the index 2 -- now 3 is deleted
console.log(arr);

let newarr=arr.slice(0,3);// returns a real copy of the lice array from index x to index y-1 (y is excluded)
console.log(newarr);

arr.reverse();

// SORTING
let arr1=[4,3,6,8,2];
let arr2=[4,3,6,8,2];
let arr1_in_String = arr.sort(); // now arr1_in_String contains all the elements of arr1 but in string form -- so .sort() alone works only with char or strings, not numbers
// sorting in ascending order
let asc_arr1 = arr.sort(function(a,b){
    return a-b; // gives ascending array
})
console.log(asc_arr1);
// sorting in descending order
let desc_arr2 = arr.sort(function(a,b){
    return b-a; // gives descending array
})
console.log(desc_arr2);
// ORR -- 
let desc_arr3=arr.sort((a,b)=>{a-b});
console.log(desc_arr3);

// FOR EACH function
let for_arr=[10,20,30,40,50];
for_arr.forEach(function(val){
    console.log(val);
});

// MAP function -- this will create an exact size of array with undefined values until you feed or store the value on a condition on every element -- it works just like foreach function but it makes a same sized array with all the values undefined if not returned anything
let map_arr1=for_arr.map(function(val){
    return 12; // means before return 12, every value in the map_arr is undefined but after map -- every value is gonna be 12 or whatever u want as per the returned value 
});
console.log(map_arr1);
let map_arr2=for_arr.map(function(val){
    if(val>20) return val; // no else - so undefined
})
console.log(map_arr2);

// FILTER function -- works on the basis of returned true(val will be stored in the newarr) and false(val will not be stored) as per the required condition -- size will be equal to the no. of elements passed
let arr3=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15];
let filter_arr=arr3.filter(function(val){
    if(val%2!=0) return true;
})
console.log(filter_arr); 

// REDUCE -- when we want to get a single val(Or reduce into a single answer)  -- 
// structure -- function(accumulator, val) {...return condition}, initial_value_of_Accumulator)
let red_arr=arr3.reduce(function(accumulator,val){
    return accumulator+val;
} , 0);
console.log(red_arr);

// FIND

// SOME -- returns true or false based on the condition
let marks=[36,40,60,45,90];
let Smart_Std=marks.some(function(val){
    return val>85;
})
console.log(Smart_Std); // true

// EVERY -- opposite to some -- returns true only if every element passes the condition/req
let smart_class=marks.every(function(val){
    return val>33;
})
console.log(smart_class);

// DESTRUCTURING -- storing required elements of array into variables in a single line of work
let des=[10,20,30,40,50];
let [a,b, ,c]=des; // means store 10, 20 and 40 in  a b c
console.log(a,b , c);

// SPREAD OPERATOR -- just like the rest operator ...arr but works in making REAL copy of an array not the referenced
let org_arr=[10,20,30,40,50];
let dup_arr=[...org_arr];
dup_arr.pop();
dup_arr.push(4);
console.log(org_arr);
console.log(dup_arr);



