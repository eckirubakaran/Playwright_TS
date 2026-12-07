// Loops

/* Loops are used to execute a block of code repeatedly until a specified condition is met. In TypeScript,
 there are several types of loops available, including for loops, while loops, and do-while loops. */

//  for Loops

/* The for loop is used to execute a block of code a specific number of times. It consists of three parts: 
the initialization, the condition, and the increment/decrement. */

/*Syntax of for loop:
for(initialization; condition; increment/decrement){
    // code to be executed
}
*/

// A for loop is useful when you know how many times you want to repeat an action.
// For example, if you want to print the numbers from 1 to 5, you can use a for loop like this:

for(let i = 1; i <= 7; i++){
    console.log(i); // Output: 1, 2, 3, 4, 5,6,7
}

console.log("*************** Exercise 2 ***************");

for (let i=10;i>=1;i--){
    console.log(i); // Output: 10, 9, 8, 7, 6, 5, 4, 3, 2, 1
}

console.log("*************** Exercise 3 ***************");

for (let name=0;name<4;name++){

    console.log("Playwright");
}

console.log("*************** Exercise 4 ***************");

// Print the even numbers from 2 to 20 using a for loop


for(let i=2;i<=20;i+=2){

    console.log(i); // Output: 2, 4, 6, 8, 10, 12, 14, 16, 18, 20
}


console.log("*************** Exercise 5 ***************");

for (let i = 10; i > 0; i -= 3) {
  console.log(i);  //
}



console.log("*************** Exercise 6  with Arrays ***************");

const fruits: string[] = ["apple", "banana", "mango", "orange"];

let fruitLength: number = fruits.length;

for (let i = 0; i < fruitLength; i++) {
  console.log(fruits[i]); // Output: apple, banana, mango, orange
}

for(let i = 0; i < fruits.length; i++){
    console.log(i , fruits[i]);
}

for (let i = 0; i < fruits.length; i++) {

    if(i==fruitLength-1){
        console.log("The Last fruit in the array is: " + fruits[i]); // Output: The Last fruit in the array is: orange
}
}


console.log("*************** Exercise 7  with Total***************");

let total: number = 0;

for (let i = 1; i <= 10; i++) {
  total += i; // total = total + i
}


// const marks: number[] = [60, 75, 90, 85];

const marks: number[] = [60, 75, 90, 85];

let totalMarks: number = 0; 

for (let i = 0; i < marks.length; i++) {
  totalMarks += marks[i]; // totalMarks = totalMarks + marks[i]
}


console.log("Total Marks: " + totalMarks); // Output: Total Marks: 310

console.log("***************Print this pattern using a loop: ***************");


for (let i = 1; i <= 5; i++) {

    console.log(`Test ${i} Passed`) 
}