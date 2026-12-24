// Property 

// Properties are values associated with an object. They can be thought of as variables that belong to an object.


// Methods

// Methods are functions that are associated with an object. They can be called to perform actions or computations related to the object.



/* 
1. A property stores data inside an object.
2. A method is a function defined inside an object.
3. Properties describe an object.
4. Methods define the actions an object can perform.
5. We access properties using dot or bracket notation.
6. We execute methods using parentheses ()

*/

const person4: { name: string; age: number; city: string; greet: () => void } = { 
    name: "Alice",
    age: 28,
    city: "Chicago",
    greet: () => {
        console.log(`Hello, my name is ${person4.name}`);
    }
};


console.log(person4.name); // Output: Alice
console.log(person4.age);

person4.greet(); // Output: Hello, my name is Alice