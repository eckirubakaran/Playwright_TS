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

