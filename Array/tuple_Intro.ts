// Tuple is a special type in TypeScript that allows you to store a fixed number of elements of different types in a single variable.
// Tuples are defined using square brackets [] and can contain elements of different types in a specific order.

// Syntax for defining a tuple:
// let tupleName: [type1, type2, type3, ...] = [value1, value2, value3, ...];

let tupleName:[number,string,boolean]=[101,"Kiruba",true]

console.log(tupleName)

// Accesing the Value

console.log(tupleName[0])
console.log(tupleName[1])
console.log(tupleName[2])

// tuple Length

console.log(tupleName.length)

// Using Loops

for (let tuple of tupleName){
    console.log(tuple)
}

// Array of Tuple


let tupleArray:[number,string][]=[[101,"A"],[102,"B"]]

for(let arr in tupleArray){

    console.log(tupleArray[arr])
}

/*  Excersie 

type PaymentData = [string, number, boolean];

let payments: PaymentData[] = [
    ["USD", 1000, true],
    ["EUR", 2000, false],
    ["INR", 5000, true]
];


Your task:
1. Use a for...of loop.
2. Print each currency.
3. Print each amount.
4. Print each payment status.
5. If status is true, print "Payment Passed".
 6. If status is false, print "Payment Failed". */

 type PaymentData = [string, number, boolean];

let payments: PaymentData[] = [
    ["USD", 1000, true],
    ["EUR", 2000, false],
    ["INR", 5000, true]
];

for(let payment of payments){

    console.log(`Currency:${payment[0]}`)
    console.log(`Amount:${payment[1]}`)
    console.log(`Status:${payment[2]}`)
    if(payment[2]){
        console.log("Payment Passed")
    } else {
        console.log("Payment Failed")
    }
}