// While Loops

/* The while loop is used to execute a block of code as long as a specified condition is true.
The syntax of a while loop is as follows:   
let i = 0;
while (i < 5) {
  console.log(i);
  i++;
}
*/

// A while loop is useful when you want to repeat an action until a certain condition is met,
//  but you may not know in advance how many times you need to repeat it. For example, 
// if you want to keep asking the user for input until they provide a valid response, you can use a while loop.

let i: number = 0;

while (i < 5) {
  console.log(i);   
    i++;}

console.log("*************** Exercise 2 ***************");

let j: number = 10;
while (j >= 1) {
  console.log(j);   
    j--;
}

console.log("*************** Exercise 3 ***************");
// Use a while loop to add numbers 1 to 5 and print the total.

let total1:number=0;

let x=10;

while(x<40){

    total1+=x;
    x++;
}
console.log(total1);

console.log("*************** Exercise 4 ***************");

// Given const pages: string[] = ["Login", "Search", "Logout"];, use a while loop to print each item with its position, like 0 Login.
const pages: string[] = ["Login", "Search", "Logout"];

let v = 0;
while (v < pages.length) {
  console.log(`${v} ${pages[v]}`);
  v++;
}


console.log("*************** Exercise 5 ***************");

// Start with let money = 100;. Keep subtracting 30 while money > 0. Print money each round. What are the printed values?

let money: number = 100;

while (money > 0) {
    money -= 30;
    console.log(money); // Output: 70, 40, 10, -20
}

console.log("*************** Exercise 6 ***************");

// Print Attempt 1, Attempt 2, Attempt 3 using a while loop.

let attempt: number = 1;

while (attempt <= 3) {  
    console.log(`Attempt ${attempt}`);
    attempt++;
}

console.log("*************** Exercise 7 ***************");

/*Rewrite: convert this for loop into a while loop:
ts
    for (let i = 0; i < 4; i++) {
      console.log("Test " + i);
    }
 */

let k: number = 0;
while (k < 4) {
    console.log("Test " + k);
    k++;
}