/* An arrow function is a shorter syntax for writing function expressions, using the => (fat arrow) symbol. 
Arrow functions are always anonymous, but they are usually assigned to a variable to give them a name.

Syntax
typescript
const add = (a: number, b: number): number => {
    return a + b;
};
*/

// With Parametes

let par=(a:number,b:number):number=> a+b;

console.log(par(10,40))

// With Out Parameters

let outPar=(a:String,b:String):String =>{

    return(`${a} ${b}`)
}

console.log(outPar("Hello","Kiruba"))

// With Defulat Parameters

const greet2 = (name: string = "Guest"): string => `Hello, ${name}!`;

console.log(greet2("Ann")); // Hello, Ann!
console.log(greet2());      // Hello, Guest!

// With Optional Parameters

const welcome = (name: string, age?: number): string => {
    if (age !== undefined) {
        return `${name} is ${age} years old`;
    }
    return `${name}'s age is unknown`;
};

console.log(welcome("Bob", 25)); // Bob is 25 years old
console.log(welcome("Bob"));     // Bob's age is unknown

// Rest Parameters

const sum = (...nums: number[]): number =>
    nums.reduce((total, n) => total + n, 0);

console.log(sum(1, 2, 3, 4)); // 10
console.log(sum());           // 0