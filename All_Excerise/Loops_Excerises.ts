// Calculate sum of first 10 Natural Number

let i:number=1;
let total_count:number=0;

while(i<=10){

   total_count=total_count+i;
   i++; 
}
console.log(`The Total Sum is ${total_count}`)

// Check the Factorial Number

let number_1:number=10;
let j:number=1;
let factorial:number=1;

while(j<=number_1){
    factorial=factorial*j;
    j++;
}

console.log(`The Factorial of 10 is ${factorial}`)


// Reverse the Number

let number_2=543149;
let reversed:number=0;

while(number_2>0){

    let digit:number=number_2%10;

    reversed=reversed*10+digit;
    
    number_2=Math.floor(number_2/10);
}
console.log(`The Reversed Number is ${reversed}`)


// Check the Prime Number

let num_3:number=5;
let x:number=2;
let isPrime:boolean=true;

if(num_3<2){
    isPrime=false;
}

while(x*x<=num_3 && isPrime){

    if(num_3%x==0){

        isPrime=false;
    }
    x++;

}
if (isPrime){
console.log(`The ${num_3} is a Prime Number`)}
else{
 console.log(`The ${num_3} is a Not a Prime Number`)}   

//  Find Largets digit in the Number

let num_4:number=86326310;

let lar_num:number=0;

while(num_4>0){

    let dig=num_4%10;

    if(dig>lar_num){
        lar_num=dig
    }

    num_4=Math.floor(num_4/10);
}

console.log(`The larget digit in the number is ${lar_num}`)

// Check Palindrome


let num_5:number=1221;
let rev:number=0;

while(num_5>0){

    let digit:number=num_5%10;

    rev=rev*10+digit;
    
    num_5=Math.floor(num_5/10);}

let res=(num_5===rev)?"The Given number is Palindrome ":"The Given number is Not Palindrome";
console.log(res);


console.log("******** Do While Excerises ************")

// Print 1 to 10

let num_6=1;

do{
    console.log(num_6);
    num_6++;
}while(num_6<=10);


console.log("******** For Loop Excerises ************")
// Print Mutiples of 5 from 5 to 50

for (let num7=5;num7<=50;num7+=5){
    console.log(num7)
}

// Pint Prime Number between 1 to 50


for (let num8 = 1; num8 <= 50; num8++) {
    let isPrime1 = true;

    if (num8 < 2) {
        isPrime1 = false;
    }

    for (let num9 = 2; num9 * num9 <= num8; num9++) {   // num9++ 
        if (num8 % num9 === 0) {                        // num8 % num9
            isPrime1 = false;
            break;
        }
    }

    if (isPrime1) {
        console.log(num8);
    }
}

// Print sum of even number between 1 to 20

let evenTotal:number=0;

for(let num10=1;num10<=20;num10++){

    if(num10%2==0){
        evenTotal+=num10
    }

}

console.log(`The total of even number is ${evenTotal}`)

// Print sum of Odd number between 1 to 20

let oddTotal:number=0;

for(let num11=1;num11<=20;num11++){

    if(num11%2!==0){
        oddTotal+=num11
    }

}

console.log(`The total of even number is ${oddTotal}`)

// Print Table of 7

for(let num12=1;num12<=100;num12++){

        let mul:number=num12*7;

        console.log(`${num12} * 7= ${mul}`)
    
}

// Print number divisble by 3 and 5 from 1 to 100

for(let num13=1;num13<=100;num13++){

    if(num13%3==0 && num13%5==0){

        console.log(`The Number divisble by 3 and 5 is ${num13} `)
    }
}

// Count the Number Digits in the Number

let num14:number=78402640;
let count:number=0;

for (let temp = num14; temp > 0; temp = Math.floor(temp / 10)) {
    count++;
}

console.log("The Total Digits in the Number is :",count)

// Conitue Statements

// print odd number from 1 to 20 and skip even number

let num15: number = 1;

while (num15 <= 20) {

    if (num15 % 2 === 0) {
        num15++;       // move forward before skipping
        continue;
    }

    console.log(num15);
    num15++;
}

// Break

// Print first even even between 1 to 10

for (let num = 1; num <= 10; num++) {
    if (num % 2 === 0) {
        console.log(num);
        break;
    }
}

