/*

Inline Object Types – Hand Notes
1. Definition
Inline Object Type means defining an object's structure (property names and data types) directly inside a function parameter or declaration.

It tells TypeScript what properties an object should contain and what data types those properties should have.
2. Syntax
function functionName(parameter: {
    property1: string;
    property2: number;
}) {
    // Function logic
}


3. Example
function displayEmployee(employee: {
    name: string;
    age: number;
    department: string;
}) {
    console.log(employee.name);
    console.log(employee.age);
    console.log(employee.department);
}

displayEmployee({
    name: "Rahul",
    age: 25,
    department: "Testing"
});


Output:
Rahul
25
Testing


4. How it works
1. Define the function.
2. Define the object structure inside the parameter.
3. Pass an object when calling the function.
4. Provide the required properties with correct data types.
5. Access the properties inside the function.
5. TypeScript Type Checking
If the property has the wrong data type, TypeScript shows an error.
function displayMobile(mobile: {
    brand: string;
    price: number;
}) {
    console.log(mobile.brand);
}

displayMobile({
    brand: "Samsung",
    price: "25000"
});


Error: price expects a number, but we provided a string.

Correct:
price: 25000


6. Required and Optional Properties
Syntax	Meaning
name: string	Required property
city?: string	Optional property
Example:
function displayStudent(student: {
    name: string;
    age: number;
    city?: string;
}) {
    console.log(student.name);
}


Here, city is optional. We can call the function with or without city.
7. Real-world Playwright Example
function login(user: {
    username: string;
    password: string;
    expectedMessage: string;
}) {
    console.log(user.expectedMessage);
}

login({
    username: "testuser",
    password: "Test@123",
    expectedMessage: "Login Successful"
});


Output:
Login Successful


8. Advantages
1. Provides type safety.
2. Prevents incorrect data types.
3. Checks required properties.
4. Useful for passing structured data into functions.
5. Helps create reusable functions for automation testing.
9. Interview Question
What are Inline Object Types in TypeScript?

Inline Object Types allow us to define an object's properties and their data types directly inside a function parameter. TypeScript checks whether the object passed to the function follows the defined structure.
10. Important Points to Remember
- Inline means writing directly where needed.
- Object structure is defined inside the function parameter.
- Required properties must be provided.
- Optional properties use ?.
- Property values must match their declared data types.

*/

// TypeAlias 

// Type Alias is a way to create a new name for a type in TypeScript. 
// It allows you to define a custom type that can be reused throughout your code. 
// Type aliases can represent primitive types, union types, intersection types, tuples, and more.

type employee = {
    name: string;
    age: number;
    department: string;
};

const emp1:employee = {
    name: "Rahul",
    age: 25,
    department: "Testing"
};

const emp2:employee = {
    name: "John",
    age: 30,
    department: "Development"
};