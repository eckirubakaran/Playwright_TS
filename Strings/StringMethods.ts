// String Methods

// Length Method
// The length property returns the length of a string.

const str:String="Mazhilini"
console.log(str.length)


// toUpperCase Method
// The toUpperCase() method converts a string to uppercase letters.


console.log(str.toUpperCase())

// toLowerCase Method
// The toLowerCase() method converts a string to lowercase letters.

console.log(str.toLowerCase())

// charAt() method
// The charAt() method returns the character at a specified index (position) in a string.

console.log(str.charAt(3))
console.log(str.charAt(7))
console.log(str.charAt(10)) // returns empty string if index is out of range

// indexOf() method
// The indexOf() method returns the index of the first occurrence of a specified value in a string.
// If the value is not found, it returns -1.

console.log(str.indexOf("i"))
console.log(str.indexOf("z"))
console.log(str.indexOf("x")) // returns -1 if value is not found

console.log(str.indexOf("i", 5)) // starts searching from index 5

// Substring() method
// The substring() method returns the part of the string between the start and end indexes, or to the end of the string.

/*substring(startIndex, endIndex)
1. Starting index is included.
2. Ending index is excluded.
3. If both indexes are equal, result is an empty string.
4. Method name is case-sensitive: substring(). */

console.log(str.substring(2, 6)) // returns "zhil"
console.log(str.substring(4)) // returns "ilini"
console.log(str.substring(6, 6)) // returns empty string

// Include() method
// The includes() method checks if a string contains a specified value and returns true or false.

console.log(str.includes("Maz")) // returns true
console.log(str.includes("maz")) // returns false (case-sensitive)
console.log(str.includes("z", 3)) // returns false (starts searching from index 3)

// StartsWith() method and EndsWith() method
// The startsWith() method checks if a string starts with a specified value and returns true or false.
// The endsWith() method checks if a string ends with a specified value and returns true or false.

/*startsWith()
- Checks whether a string begins with specified text.
- Returns true or false.
- Case-sensitive.
endsWith()
- Checks whether a string finishes with specified text.
- Returns true or false.
- Case-sensitive. */

console.log(str.startsWith("Maz")) // returns true
console.log(str.startsWith("maz")) // returns false (case-sensitive)
console.log(str.startsWith("z", 3)) // returns false (starts searching from index 3)

console.log(str.endsWith("ini")) // returns true
console.log(str.endsWith("Ini")) // returns false (case-sensitive)
// console.log(str.endsWith("z", 3)) // returns false (starts searching from index 3)

// Replace() method
// The replace() method replaces a specified value with another value in a string.
// The replace() method does not change the original string, but returns a new string with the specified value replaced.
// It will replace the first match only. To replace all matches, use a regular expression with the /g flag.

console.log(str.replace("Maz", "Mazh")) // returns "Mazhilini"
console.log(str.replace("z", "Z")) // returns "MaZhilini"
console.log(str.replace(/i/g, "I")) // returns "MazhIlInI" (replaces all occurrences of "i" with "I")

// Split() method
// The split() method splits a string into an array of substrings, and returns the new array.
// The split() method does not change the original string.

console.log(str.split("z")) // returns ["Maz", "hilini"]
console.log(str.split("")) // returns ["M", "a", "z", "h", "i", "l", "i", "n", "i"]

let customerDetails: string = "Arun,502,Successful";

let newUpdatedDetails=customerDetails.split(",");

console.log(newUpdatedDetails) // returns ["Arun", "502", "Successful"]
console.log(newUpdatedDetails[0]) // returns "Arun"

// Trim() method
// The trim() method removes whitespace from both ends of a string.Not the Spaces between the words.
// The trim() method does not change the original string.
// trimStart() method removes whitespace from the beginning of a string.
// trimEnd() method removes whitespace from the end of a string.

let str1: string = "   Hello World!   ";

console.log(str1.trim()) // returns "Hello World!"
console.log(str1.trimStart()) // returns "Hello World!   "
console.log(str1.trimEnd()) // returns "   Hello World!"

// Concat() method
// The concat() method concatenates (joins) two or more strings and returns a new string.
// The concat() method does not change the original strings.


let str2: string = "Hello";
let str3: string = "World";
let str4: string = "Welcome";

console.log(str2.concat(" ", str3, " ", str4)) // returns "Hello World Welcome"
console.log(str2 + " " + str3 + " " + str4) // returns "Hello World Welcome" (using + operator)
console.log(`${str2} ${str3} ${str4}`) // returns "Hello World Welcome" (using template literals)
