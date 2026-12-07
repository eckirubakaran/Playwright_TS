// Advances Methods for Arrays in TypeScript

// forEach Method
// The forEach() method executes a provided function once for each array element.   
// forEach() does not change the original array and does not return a value.

let paymentMeoths: string[] = [
    "UPI",
    "Debit Card",
    "Net Banking",
    "Wallet",
    "Credit Card"
];

paymentMeoths.forEach((methods,index)=>{

    console.log(`Payment Method at index ${index} is ${methods}`)
})

paymentMeoths.forEach(function(metho,index){

    console.log(`Payment Method at index ${index} is ${metho}`)
})

// map Method
// The map() method creates a new array populated with the results of calling a provided function on every element in the calling array.
// The map() method does not change the original array and returns a new array.

let mappedPaymentMethods = paymentMeoths.map((methods)=>{

    return (`Payment Method is ${methods}`)
})

console.log(mappedPaymentMethods)

// filter Method
// The filter() method creates a new array with all elements that pass the test implemented by the provided function.
// The filter() method does not change the original array and returns a new array.

let matchedpaymentMethods = paymentMeoths.filter((methods)=>{
    return methods.includes("Card") 
})

console.log(matchedpaymentMethods)