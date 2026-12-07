// ============================================================
// One NEW question for each key trick (plain code, no functions)
// Run with:  npx ts-node loop_tricks_practice.ts
// ============================================================

export {};


// ------------------------------------------------------------
// Q1. FIBONACCI
// Trick: next = a + b, then slide a = b, b = next
// Question: Print all Fibonacci numbers that are less than or equal to 50
//           and also find their total.
// ------------------------------------------------------------
console.log("---- Q1. Fibonacci up to 50 ----");

const fibLimit: number = 50;
let fibA: number = 0;
let fibB: number = 1;
let fibTotal: number = 0;
let fibOutput: string = "";

while (fibA <= fibLimit) {           // stop when the number crosses the limit
    fibOutput += fibA + " ";
    fibTotal += fibA;                // add to the total

    const fibNext: number = fibA + fibB;
    fibA = fibB;
    fibB = fibNext;
}
console.log(fibOutput);              // 0 1 1 2 3 5 8 13 21 34
console.log(`Total = ${fibTotal}`);  // 88


// ------------------------------------------------------------
// Q2. SUM OF DIGITS
// Trick: % 10 to take, / 10 to remove
// Question: Find the PRODUCT of the digits and the COUNT of even digits
//           in the number 2468135.
// ------------------------------------------------------------
console.log("---- Q2. Product of digits and even digit count ----");

const dgOriginal: number = 2468135;
let dgTemp: number = dgOriginal;
let dgProduct: number = 1;           // starts at 1 (not 0, or the answer is always 0)
let dgEvenCount: number = 0;

while (dgTemp > 0) {
    const dgDigit: number = dgTemp % 10;   // take

    dgProduct *= dgDigit;                  // multiply
    if (dgDigit % 2 === 0) {
        dgEvenCount++;
    }

    dgTemp = Math.floor(dgTemp / 10);      // remove
}
console.log(`Product of digits of ${dgOriginal} = ${dgProduct}`);   // 5760
console.log(`Even digits = ${dgEvenCount}`);                        // 4 (2, 4, 6, 8)


// ------------------------------------------------------------
// Q3. ARMSTRONG
// Trick: digit^(digit count), compare with original
// Question: Print all Armstrong numbers from 100 to 999 (3 digits).
//           Since every number has exactly 3 digits, power is always 3.
// ------------------------------------------------------------
console.log("---- Q3. Armstrong numbers 100 to 999 ----");

for (let amNum = 100; amNum <= 999; amNum++) {
    let amTemp: number = amNum;       // copy, so amNum is never destroyed
    let amSum: number = 0;

    while (amTemp > 0) {
        const amDigit: number = amTemp % 10;
        amSum += amDigit * amDigit * amDigit;     // digit cubed
        amTemp = Math.floor(amTemp / 10);
    }

    if (amSum === amNum) {            // compare with original
        console.log(amNum);           // 153 370 371 407
    }
}


// ------------------------------------------------------------
// Q4. GCD
// Trick: a % b, swap until b is 0
// Question: Find the LCM of 12 and 18 using GCD.
//           Formula: LCM = (a * b) / GCD
// ------------------------------------------------------------
console.log("---- Q4. LCM using GCD ----");

const lcmFirst: number = 12;
const lcmSecond: number = 18;
let gcdA: number = lcmFirst;
let gcdB: number = lcmSecond;

while (gcdB !== 0) {
    const gcdRemainder: number = gcdA % gcdB;
    gcdA = gcdB;
    gcdB = gcdRemainder;
}

const lcmResult: number = (lcmFirst * lcmSecond) / gcdA;
console.log(`GCD = ${gcdA}`);       // 6
console.log(`LCM = ${lcmResult}`);  // 36


// ------------------------------------------------------------
// Q5. VOWELS
// Trick: check each letter against a, e, i, o, u
// Question: Count vowels AND consonants in "Programming Is Fun".
//           Spaces must not be counted as consonants.
// ------------------------------------------------------------
console.log("---- Q5. Vowels and consonants ----");

const vcText: string = "Programming Is Fun";
const vcVowels: string = "aeiou";
let vcVowelCount: number = 0;
let vcConsonantCount: number = 0;

for (let i = 0; i < vcText.length; i++) {
    const vcLetter: string = vcText[i].toLowerCase();

    if (vcVowels.includes(vcLetter)) {
        vcVowelCount++;
    } else if (vcLetter >= "a" && vcLetter <= "z") {   // a letter, but not a vowel
        vcConsonantCount++;
    }
    // spaces fall through and are ignored
}
console.log(`Vowels = ${vcVowelCount}`);           // 5
console.log(`Consonants = ${vcConsonantCount}`);   // 11


// ------------------------------------------------------------
// Q6. PATTERNS
// Trick: outer = rows, inner = columns
// ------------------------------------------------------------

// 6a. Inverted triangle: row 1 has the most stars
console.log("---- Q6a. Inverted triangle ----");

const invRows: number = 5;
for (let row = 1; row <= invRows; row++) {
    let invLine: string = "";
    for (let col = 1; col <= invRows - row + 1; col++) {   // 5, 4, 3, 2, 1 stars
        invLine += "* ";
    }
    console.log(invLine);
}

// 6b. Number triangle: row i prints 1 to i
console.log("---- Q6b. Number triangle ----");

const numRows: number = 5;
for (let row = 1; row <= numRows; row++) {
    let numLine: string = "";
    for (let col = 1; col <= row; col++) {
        numLine += col + " ";
    }
    console.log(numLine);
}

// 6c. Square of stars
console.log("---- Q6c. Square ----");

const sqSize: number = 4;
for (let row = 1; row <= sqSize; row++) {
    let sqLine: string = "";
    for (let col = 1; col <= sqSize; col++) {
        sqLine += "* ";
    }
    console.log(sqLine);
}