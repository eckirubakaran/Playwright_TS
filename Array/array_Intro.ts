// Array is used to store multiple values in a single variable. It is a collection of elements, where each element can be of any data type. 
// In TypeScript, arrays can be defined using two syntaxes: the array literal syntax and the generic array type syntax.

// 1. Array Literal Syntax: You can define an array using square brackets [] and specify the type of elements it can hold.
// Example: let numbers: number[] = [1, 2, 3, 4, 5];

// 2. Generic Array Type Syntax: You can also define an array using the Array<T> syntax, where T represents the type of elements in the array.
// Example: let fruits: Array<string> = ["Apple", "Banana", "Orange"];

// Here are some examples of how to use arrays in TypeScript:

// Example 1: Defining an array of numbers
let numbers: number[] = [10, 20, 30, 40, 50];
console.log(numbers); // Output: [10, 20, 30, 40, 50]

// Example 2: Defining an array of strings
let fruits: Array<string> = ["Apple", "Banana", "Orange"];
console.log(fruits); // Output: ["Apple", "Banana", "Orange"]

// Example 3: Defining an array of mixed types (using union types)
let mixedArray: (number | string)[] = [1, "two", 3, "four"];
console.log(mixedArray); // Output: [1, "two", 3, "four"]

// Example 4: Accessing array elements
console.log(numbers[0]); // Output: 10
console.log(fruits[1]); // Output: "Banana" 

// Example 5: Modifying array elements
numbers[2] = 35;
console.log(numbers); // Output: [10, 20, 35, 40, 50]   

// Accessing the length of an array
console.log(numbers.length); // Output: 5

// Example 6: Iterating over an array using a for loop
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

// Example 7: Iterating over an array using for...of method
for (const fruit of fruits) {
    console.log(fruit);
}

// Example 8: Iterating over an array using for...in method
for (const index in numbers) {
    console.log(numbers[index]);
}