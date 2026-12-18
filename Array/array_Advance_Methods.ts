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


// Reduce Method
// The reduce() method executes a reducer function (that you provide) on each element of the array, resulting in a single output value.
// The reduce() method does not change the original array and returns a single value.


let paymentAmounts: number[] = [500, 2500, 1500, 5000, 1000, 3500];

let hightestamt=paymentAmounts.reduce((hightest,amt)=>{

  if(amt>hightest){
    return hightest=amt;
  }
  return hightest;
},500)

// Some Method
// The some() method tests whether at least one element in the array passes the test implemented by the provided function.
// The some() method does not change the original array and returns a boolean value.

let hasHighAmount = paymentAmounts.some((amt) => {
    return amt > 3000;
});

console.log(hasHighAmount);

// Every Method
// The every() method tests whether all elements in the array pass the test implemented by the provided function.
// The every() method does not change the original array and returns a boolean value.

let allAmountsHigh = paymentAmounts.every((amt) => {
    return amt > 300;
});

console.log(allAmountsHigh);