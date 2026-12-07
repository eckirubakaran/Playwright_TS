// Functions is  Piece of Code or block of codes which is used to execute and reusable purpose

/* Function functionName():return type{
        Statements Code;
}

functionName(); => functions Calling  */

// Names Functions

// FUnctions with not parameters

function sayHello():void{

    console.log("Hello World")
}

sayHello();

// Functions with Parameters and return Type

function greet(name:string): string{

    return ("Hello " + name +"!")
}

console.log(greet("Kiruba"));

// Functions with Rest Parameters

/*Rest Parameters in TypeScript: Summary Notes
What They Are

A rest parameter lets a function accept any number of arguments and collects them into a single array. It is written with three dots (...) before the parameter name.

Key Rules
Syntax: ...name: Type[]
Must be an array type, such as number[], string[], or a union like (string | number)[].
Only one rest parameter is allowed per function.
It must be the last parameter in the list.
It can have zero or more arguments passed to it. With zero arguments, you get an empty array.*/


function restfunction(...element:(string | number)[]):void{

    console.log( element.length)

}

restfunction("Hello",3,6,2,0,4,"gdsgg","dhiks")

// function with Optional Parameters

function optionalPara(a:number,b:String,c?:number):void
{

    if(c!==undefined){
 console.log(`${a}. My Name is ${b} and My Age is ${c}`)}
 else{
     console.log(`${a}. My Name is ${b} and Not  Interest to  disclose My Age `)
 }

}

optionalPara(1,"Kiruba")
optionalPara(2,"Karan",23)

// function with Default Parameters

function deafultPara(a:String,b:String="Welcome"):void{

    console.log(`Hello ${a} ! , ${b}`)

}

deafultPara("Kiruba")
deafultPara("Kiruba", "Hii...")