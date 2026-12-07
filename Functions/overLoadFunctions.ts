// OverLoad Function is a function that can have multiple signatures.
// It allows you to define different ways to call the same function, depending on the types and number of arguments passed to it.
// In TypeScript, you can achieve function overloading by defining multiple function signatures followed by a single implementation.

// 1.Signatures: You define multiple function signatures with different parameter types and return types. 
// Each signature represents a different way to call the function.

// 2.Implementation: After defining the signatures, you provide a single implementation of the function that handles all the different cases.

// 3.Calling the Function: When you call the overloaded function, TypeScript will determine which signature to use based on the arguments you provide. 
// It will then execute the corresponding implementation.

function add(a: number, b: number): number;
function add(a: string, b: string): string;

function add(a: number | string, b: number | string): number | string {
    if(typeof a === "number" && typeof b === "number") {
        return a + b;
    }else{
  return (`${a} ${b}`);}
}

console.log(add(5, 10)); // Output: 15
console.log(add("Hello, ", "World!")); // Output: Hello, World!


// Signature 1: greet(name: string)                  → prints "Hello, <name>"
// Signature 2: greet(name: string, times: number)   → prints "Hello, <name>" that many times


function greet(name:string):void;
function greet(name:string, times:number):void;

function greet(name:string,times?:number):void{

    if(typeof name==="string" && typeof times==="number"){
        for(let i=0;i<times;i++){
            console.log(`Hello, ${name}`);
        }}
        else if(typeof name==="string"){
            console.log(`Hello, ${name}`);
        }
}

greet("Sam");      // Hello, Sam
greet("Sam", 3);  // Hello, Sam (x3)