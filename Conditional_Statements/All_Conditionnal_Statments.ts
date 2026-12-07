// Conditional Statements => Used to perform different actions based on different conditions
console.log("*************** Only If Statements ***************");
let val1: number = 10;

if (val1 > 5) {
    console.log("val1 is greater than 5"); // Output: val1 is greater than 5
}   

console.log("*************** If-Else Statements ***************");
let val2: number = 3;
if (val2 > 5) {
    console.log("val2 is greater than 5");
} else {
    console.log("val2 is not greater than 5"); // Output: val2 is not greater than 5
}

console.log("*************** If-Else If-Else Statements ***************");
let val3: number = 7;   
if (val3 > 10) {
    console.log("val3 is greater than 10");
} else if (val3 > 5) {
    console.log("val3 is greater than 5 but not greater than 10");
} else {
    console.log("val3 is not greater than 5");
}

// Using Logical Operators in Conditional Statements
console.log("*************** Using Logical Operators in Conditional Statements ***************");
let val4: number = 15;      
if (val4 >= 10 && val4 <= 20) {
    console.log("val4 is between 10 and 20"); // Output: val4 is between 10 and 20
}   else if (val4 < 10) {
    console.log("val4 is less than 10");
}else {
    console.log("val4 is greater than 20");
}

// Switch Statement
console.log("*************** Switch Statement ***************");
let day: number = 3;
switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    default:
        console.log("Invalid day");
}