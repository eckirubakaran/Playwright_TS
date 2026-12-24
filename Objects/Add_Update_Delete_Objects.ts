// Adding the property in the existing Objects

const person1: { name: string; age: number; city: string; country?:string } = {
    name: "John",
    age: 30,
    city: "New York"
};

person1.country = "USA"; // Adding a new property 'country' to the person1 object
console.log(person1.country); // Output: USA

// Updating the property in the existing Objects

const person2: { name: string; age: number; city: string } = {
    name: "Jane",
    age: 25,
    city: "Los Angeles"
};

person2.age = 26; // Updating the 'age' property of the person2 object
console.log(person2.age); // Output: 26


// Deleting the property in the existing Objects

const person3: { name: string; age: number; city: string; country?:string } = { 
    name: "Bob", age: 24, city: "Erode", country: "India" };

    delete person3.country; // Deleting the 'country' property from the person3 object
console.log(person3); 