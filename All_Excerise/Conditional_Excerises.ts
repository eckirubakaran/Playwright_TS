// Check If the Character is Upercase 

let char: string = "A";
if(char >= "A"&& char<="Z"){
    console.log(`${char} is an uppercase letter`); // Output: A is an uppercase letter
}


// If a number is mutiple by 10

let num: number = 20;
if(num % 10 === 0){
    console.log(`${num} is a multiple of 10`); // Output: 20 is a multiple of 10
}

// Check the Person is Teenager or Not (Age between 13 and 19)

let age:number=25;

if(age>=13 && age<=19){
    console.log(`The person is a teenager`); // Output: The person is a teenager
}else{
    console.log(`The person is not a teenager`);
}

// Compare two numbers and print the largest one

let num1: number = 45;
let num2: number = 25;

if(num1>num2){
    console.log(`${num1} is the largest number`); // Output: 25 is the largest number
}else{
    console.log(`${num2} is the largest number`);
}

// CHeck if a number is positive, negative or zero

let number: number = 0;

if(number>0){
    console.log(`${number} is a positive number`); // Output: -5 is a negative number
}else if(number<0){
    console.log(`${number} is a negative number`);
}else{
    console.log(`${number} is zero`);
}

// Check person is eligible for seniior citizen discount (Age 60 or above)

let personAge:number=60;

if(personAge>=60){
    console.log(`The person is eligible for senior citizen discount`); // Output: The person is eligible for senior citizen discount
}else{
    console.log(`The person is not eligible for senior citizen discount`);
}

// Check number is positive and even

let number1: number = -8;

if(number1>0){

    if(number1%2===0){
        console.log(`${number1} is a positive and even number`); // Output: 8 is a positive and even number
    }
    else{
        console.log(`${number1} is a positive but not an even number`);
    }
}else {
    console.log(`${number1} is not a positive number`);
}

// Check if a character is UpperCase Vowel or not

let character: string = "E";

if(character=== character.toUpperCase()){

    if(character=== "A" || character=== "E" || character=== "I" || character=== "O" || character=== "U"){

        console.log(`${character} is an uppercase vowel`); // Output: E is an uppercase vowel
    }
    else{
        console.log(`${character} is an uppercase consonant`);
    }

}
else{
    console.log(`${character} is not an uppercase letter`);
}


// Check the largest number among three numbers
let number2: number = 15;
let number3: number = 25;
let number4: number = 35;

if(number2>number3 && number2>number4){
    console.log(`${number2} is the largest number`); // Output: 35 is the largest number
}else if(number3>number2 && number3>number4){
    console.log(`${number3} is the largest number`);
}else{
    console.log(`${number4} is the largest number`);
}


// Check number is divisible by 5 and 10

let number5: number = 50;

if(number5%5===0 && number5%10===0){
    console.log(`${number5} is divisible by both 5 and 10`); // Output: 50 is divisible by both 5 and 10
}   else if(number5%5===0){
    console.log(`${number5} is divisible by 5 but not by 10`);
}else if(number5%10===0){
    console.log(`${number5} is divisible by 10 but not by 5`);
}else{
    console.log(`${number5} is not divisible by either 5 or 10`);
}

// check char is vowel or consonant

let char1: string = "b";    

if(char1==="a" || char1==="e" || char1==="i" || char1==="o" || char1==="u" || char1==="A" || char1==="E" || char1==="I" || char1==="O" || char1==="U"){
    console.log(`${char1} is a vowel`); // Output: b is a consonant
}else{
    console.log(`${char1} is a consonant`);
}


// Check number is divisible by 2 and 3
let num6: number = 12;
if(num6%2===0 && num6%3===0){
    console.log(`${num6} is divisible by both 2 and 3`);
}else if(num6%2===0){
    console.log(`${num6} is divisible by 2 but not by 3`);
}else if(num6%3===0){
    console.log(`${num6} is divisible by 3 but not by 2`);
}else{
    console.log(`${num6} is not divisible by either 2 or 3`);
}


console.log("*************** Switch Statement ***************");

let month: number = 4;
switch(month){
    case 1:
        console.log("January");
        break;
    case 2:
        console.log("February");
        break;
    case 3:
        console.log("March");
        break;
    case 4:
        console.log("April");
        break;
    case 5:
        console.log("May"); 
        break;
    case 6:
        console.log("June");        
        break;
    case 7:
        console.log("July");        
        break;
    case 8:
        console.log("August");        
        break;
    case 9:
        console.log("September");        
        break;
    case 10:
        console.log("October");        
        break;
    case 11:
        console.log("November");        
        break;
    case 12:
        console.log("December");        
        break;  
    default:
        console.log("Invalid month");
}



// Print the Season based on the month number

let monthNumber: number = 7;

switch(monthNumber){
    case 1:
    case 2:
    case 12:
        console.log("Winter");
        break;
    case 3:
    case 4:
    case 5:
        console.log("Spring");
        break;
    case 6:
    case 7:
    case 8:
        console.log("Summer");
        break;
    case 9:
    case 10:
    case 11:
        console.log("Autumn");
        break;
    default:
        console.log("Invalid month");   
}


// let number7: number = Number(prompt("Enter a  First number: "));
// let number8: number = Number(prompt("Enter a Second number: "));
// let operatoer: any = prompt("Enter an operation (+, -, *, /): ");

// switch(operatoer){

//     case "+":
//         console.log(`${number7} + ${number8} = ${number7 + number8}`);
//         break;
//     case "-":
//         console.log(`${number7} - ${number8} = ${number7 - number8}`);
//         break;
//     case "*":
//         console.log(`${number7} * ${number8} = ${number7 * number8}`);
//         break;
//     case "/":
//         if(number8 !== 0){
//             console.log(`${number7} / ${number8} = ${number7 / number8}`);
//         }   else{   
//             console.log("Division by zero is not allowed");
//         }
//         break;
//     default:
//         console.log("Invalid operator");
// }