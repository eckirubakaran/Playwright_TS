// Operators
//  It is a symbol used by the compiler to perform specific operations on one, two, or more operands.

// Arithmetic Operators => Used to perform mathematical operations on numeric values

console.log("*************** Arithmetic Operators ***************");
let a: number = 10;
let b: number = 5;

console.log(a + b); // Output: 15
console.log(a - b); // Output: 5
console.log(a * b); // Output: 50
console.log(a / b); // Output: 2
console.log(a % b); // Output: 0
console.log(a ** b); // Output: 100000

// Assignment Operators => Used to assign values to variables
console.log("*************** Assignment Operators ***************");
let c: number = 20;
console.log(c); // Output: 20
c += 5; // c = c + 5
console.log(c); // Output: 25
c -= 10; // c = c - 10
console.log(c); // Output: 15   
c *= 2; // c = c * 2
console.log(c); // Output: 30   
c /= 3; // c = c / 3
console.log(c); // Output: 10       
c %= 4; // c = c % 4
console.log(c); // Output: 2


// Comparison Operators => Used to compare two values and return a boolean result
console.log("*************** Comparison / Relational Operators ***************");
let d: number = 10;
let e: number = 20; 
console.log(d == e); // Output: false
console.log(d != e); // Output: true
console.log(d > e); // Output: false
console.log(d < e); // Output: true
console.log(d >= e); // Output: false
console.log(d <= e); // Output: true    
console.log(d === e); // Output: false
console.log(d !== e); // Output: true


// Logical Operators => Used to perform logical operations on boolean values 

console.log("*************** Logical Operators ***************");
let f: boolean = true;
let g: boolean = false;
console.log(f && g); // Output: false
console.log(f || g); // Output: true
console.log(!f); // Output: false

// PreIncrement and PostIncrement Operators => Used to increment the value of a variable by 1
console.log("*************** PreIncrement and PostIncrement Operators ***************");
let h: number = 5;
console.log(h++); // Output: 5 (PostIncrement: returns the value before incrementing)
console.log(h); // Output: 6
let i: number = 5;
console.log(++i);   // Output: 6 (PreIncrement: returns the value after incrementing)   
console.log(i); // Output: 6

// PreDecrement and PostDecrement Operators => Used to decrement the value of a variable by 1
console.log("*************** PreDecrement and PostDecrement Operators ***************");
let j: number = 5;
console.log(j--); // Output: 5 (PostDecrement: returns the value before decrementing)
console.log(j); // Output: 4        
let k: number = 5;
console.log(--k);   // Output: 4 (PreDecrement: returns the value after decrementing)
console.log(k); // Output: 4    

// Ternary Operator => Used to evaluate a condition and return one of two values based on the result
console.log("*************** Ternary Operator ***************");
let l: number = 10;
let m: number = 20;
let result: string = (l > m) ? "l is greater than m" : "l is less than or equal to m";
console.log(result); // Output: l is less than or equal to m

