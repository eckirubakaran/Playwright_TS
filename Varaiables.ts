// Variables - It is a Container used to store data values  , var ,let ,const

/* We can differentiate between var, let, and const based on their 
  scope  , Redeclaration, Declaration , Re-initialization and  Hoisting */


//   Scope - Function Scope and Block Scope

// Var is a Function Scoped variable, it is accessible within the function it is declared in.

// Let and Const are Block Scoped variables, they are accessible only within the block they are declared in (e.g., inside a loop or an if statement).


// Variable Declaration 

// Without adding the Data Type
 var age = 25; 

// With adding the Data Type 
var Username: string ="Kiruba"

// Function Scope Example

function functionScopeExample() {
    var functionScopedVar = "I am function scoped";
    console.log(functionScopedVar); // Accessible here
}

functionScopeExample()

// console.log(functionScopedVar); // Error: functionScopedVar is not defined outside the function

// Block Scope Example

function blockScopeExample() {

    if (true) {
        var blockScopedVar = "I am block scoped (var)";
        let blockScopedLet = "I am block scoped (let)";
        const blockScopedConst = "I am block scoped (const)";
        console.log(blockScopedVar);
        console.log(blockScopedLet);
        console.log(blockScopedConst);
}
        console.log(blockScopedVar);
        
}
blockScopeExample()