//  Type Script is the Main feature in TS , it Prevent us to store the wrong data type in a variable. It is a way to ensure that the data we are storing in a variable is of the correct type.

let age1: number = 25; // Correct data type
let name1: string = "John"; // Correct data type
let isActive1: boolean = true; // Correct data type

console.log(age1); // Output: 25
console.log(name1); // Output: John
console.log(isActive1); // Output: true


//  age1 = "25"; // Error: Type 'string' is not assignable to type 'number'

// Annotations - We can use annotations to specify the type of a variable explicitly. This is useful when we want to ensure that a variable can only hold values of a specific type.

let age2:number=35;
let name2:string="Jane";

// Type Inference - TypeScript can automatically infer the type of a variable based on the value assigned to it. This means that we don't always have to explicitly specify the type of a variable.

let age3 = 30; // TypeScript infers that age3 is of type number
let name3 = "Alice"; // TypeScript infers that name3 is of type string
