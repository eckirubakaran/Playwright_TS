// Push and Pop Methods
// Push method adds one or more elements to the end of an array and returns the new length of the array.
// pop method removes the last element from an array and returns that element. This method changes the length of the array.

let cur:string[]=["INR","USD","EUR","SGD"]

console.log("Before Push: ", cur) // ["INR","USD","EUR","SGD"]
console.log("Length before Push: ", cur.length)

cur.push("AUD","GBP")

console.log("After Push: ", cur) // ["INR","USD","EUR","SGD","AUD","GBP"]
console.log("Length after Push: ", cur.length)


let removedElement = cur.pop();

console.log("Removed Element: ", removedElement) // "GBP"


console.log("After Pop: ", cur) // ["INR","USD","EUR","SGD"]
console.log("Length after Pop: ", cur.length)


// Shift and Unshift Methods
// Shift method removes the first element from an array and returns that removed element. This method changes the length of the array.
// unshift method adds one or more elements to the beginning of an array and returns the new length of the array.

let paymentMethods: string[] = [
    "UPI",
    "Debit Card",
    "Net Banking"
];

console.log(paymentMethods)

paymentMethods.unshift("Credit Card", "Wallet");
console.log(paymentMethods)

let removedPaymentMethod = paymentMethods.shift();
console.log(removedPaymentMethod)
console.log(paymentMethods)
console.log(paymentMethods.length)

//Concat Method
// The concat() method is used to merge two or more arrays.
//  This method does not change the existing arrays, but instead returns a new array.


let arr1:Array<number>=[1,2,3,4,5]
let arr2:number[]=[6,7,8,9,10]


let allNumber=arr1.concat(arr2)
console.log(allNumber) // [1,2,3,4,5,6,7,8,9,10]
console.log(allNumber.length) 

console.log(arr1) // [1,2,3,4,5]
console.log(arr2) // [6,7,8,9,10]

// Slice Method
// The slice() method returns a shallow copy of a portion of an array into a new array object selected from start to end (end not included) where start and end represent the index of items in that array. 
// The original array will not be modified.

let currencies: string[] = [
    "INR",
    "USD",
    "EUR",
    "GBP",
    "SGD",
    "AUD"
];

let selectedCurrencies=currencies.slice(1,4)

console.log(selectedCurrencies) // ["USD","EUR","GBP"]
console.log(currencies) // ["INR","USD","EUR","GBP","SGD","AUD"]
console.log(selectedCurrencies.length) // 6

// Splice Method
// The splice() method changes the contents of an array by removing or replacing existing elements and/or adding new elements in place.

let paymentMethod: string[] = [
    "UPI",
    "Debit Card",
    "Net Banking",
    "Wallet",
    "IMPS"
];

let removedPaymentMethods=paymentMethod.splice(2,1)

console.log(removedPaymentMethods) 

paymentMethod.splice(1,0,"Credit Card")

console.log(paymentMethod)
console.log("Length: ", paymentMethod.length) // ["UPI","Credit Card","Debit Card","Net Banking","Wallet","IMPS"]


// IndexOf Method
// The indexOf() method returns the first index at which a given element can be found in the array, or -1 if it is not present.

let currency: string[] = [
    "INR",
    "USD",
    "EUR",
    "GBP",
    "SGD",
    "AUD","USD"
];


console.log(currency.indexOf("EUR"))
console.log(currency.indexOf("AUD"))
console.log(currency.indexOf("CAD"))
console.log(currency.indexOf("USD",2))


// includes Method
// The includes() method determines whether an array includes a certain value among its entries, returning true or false as appropriate.

let supportedCurrencies: string[] = [
    "INR",
    "USD",
    "EUR",
    "GBP"
];

console.log(supportedCurrencies.includes("USD")) // true
console.log(supportedCurrencies.includes("AUD"))
console.log(supportedCurrencies.includes("INR"))
console.log(supportedCurrencies.includes("EUR",2))

let paymentMeths: string[] = [
    "UPI",
    "Debit Card",
    "Net Banking",
    "Wallet"
];

if(paymentMeths.includes("UPI")){
    console.log("UPI is supported")
}else if (paymentMeths.includes("Credit Card")){
    console.log("Credit Card is supported")
}else{
    console.log("Payment method not supported")
}

// ToString Method
// The toString() method returns a string representing the specified array and its elements.

let numbers: number[] = [10, 20, 30, 40, 50];

const numbersString=numbers.toString();
console.log(numbersString) // "10,20,30,40,50"

console.log(typeof numbersString) // "string"

console.log(numbers)    