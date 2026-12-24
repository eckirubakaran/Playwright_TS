// Objects is a fundamental data structure in TypeScript that allows you to store collections of key-value pairs. 
// Each key is a string (or symbol), and each value can be of any type, including other objects. 
// An object is a collection of related data stored together in key-value pairs.

// Syntax for creating an object in TypeScript:
// let objectName: { key1: type1; key2: type2; ... } = { key1: value1, key2: value2, ... };

// Accessing Object Properties:
// You can access the properties of an object using dot notation or bracket notation.

const person: { name: string; age: number; city: string } = {
    name: "John",
    age: 30,
    city: "New York"
};

console.log(person.name); // Output: John
console.log(person.age); // Output: 30
console.log(person.city); // Output: New York

console.log(person["name"]); // Output: John
console.log(person["age"]); // Output: 30
console.log(person["city"]); // Output: New York


// Objects Types in TypeScript:

// Object type is used to define the shape of an object. It specifies the properties and their types that an object can have.

// Example of defining an object type:

const car: { make: string; model: string; year: number } = {
    make: "Toyota",
    model: "Camry",
    year: 2020
};  

console.log(car.make); // Output: Toyota
console.log(car.model); // Output: Camry
console.log(car.year); // Output: 2020

// Different ways to create objects in TypeScript:

// 1. Using Object Literal Notation:
const book1: { title: string; author: string; pages: number } = {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    pages: 180
};

// 2. Using the New Object()

const book2: { title: string; author: string; pages: number } = new Object() as { title: string; author: string; pages: number };

book2.title = "1984";
book2.author = "George Orwell";
book2.pages = 328;

