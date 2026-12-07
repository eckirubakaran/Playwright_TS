// Primitive Data Types  =>  Number, String, Boolean, Null, Undefined, Any, Void , Union
// Non - Primitive Data Types => Object, Array, Tuple, Function, Class, Interface

// typeof is used to check the data type of a variable

// Numbers => Used to Store numeric values (both integers and floating-point numbers)
let n1: number = 30;
let n2: number = 3.14;

console.log(typeof n1); // Output: number

console.log(n1); // Output: 30
console.log(n2); // Output: 3.14


//  Strings => Used to Store textual data (sequence of characters)
let str1: string = "Hello, TypeScript!";
let str2: string = 'TypeScript is awesome!';

console.log(typeof (str1)); // Output: string

console.log(str1); // Output: Hello, TypeScript!

console.log("Good ", str2); // Output: Good TypeScript is awesome!

console.log(`This is a template literal: ${str1} ${str2}`); // Output: This is a template literal: Hello, TypeScript! TypeScript is awesome!


// Boolean => Used to Store true or false values    
let isActive: boolean = true;
let isCompleted: boolean = false;

console.log(isActive); // Output: true
console.log(isCompleted); // Output: false

// Null & Undefined => Used to represent the absence of a value or an uninitialized variable
let nullValue: null = null;
let undefinedValue: undefined = undefined;
let undefinedValue2: undefined;

console.log(nullValue); // Output: null
console.log(undefinedValue); // Output: undefined
console.log(undefinedValue2); // Output: undefined  

// Any => Used to Store any type of value (disables type checking for that variable)
let anyValue: any = 42;
anyValue = "Now I'm a string!";
console.log(typeof anyValue); // Output: string
anyValue = true;
console.log(typeof anyValue); // Output: boolean

console.log(anyValue); // Output: true  

// Union => Used to Store multiple types of values (allows a variable to hold values of different types)
let unionValue: number | string | boolean ;
unionValue = 100;
console.log(typeof unionValue); // Output: number
unionValue = "Now I'm a string!";
console.log(typeof unionValue); // Output: string
unionValue = false;
console.log(typeof unionValue); // Output: boolean

console.log(unionValue); // Output: false

// Void => Used to indicate that a function does not return a value
function logMessage(message: string): void {
    console.log(message);
}

logMessage("This function does not return a value."); // Output: This function does not return a value.

function logMessage2(message: string): string{

    return message;
}

console.log(logMessage2("This function returns a value.")); // Output: This function returns a value.


