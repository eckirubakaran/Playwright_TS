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