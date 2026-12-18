/* String:
- A string is a group of characters used to represent text.
- Numbers inside quotation marks are also treated as strings.
- Strings can be declared using single quotes, double quotes or backticks.
- String indexing starts from zero.
- Each character has its own index.
- Strings are commonly used in automation for text validation.  */

//  Template Literals

/* Template Literals
- Template literals use backticks (` `).
- ${variable} inserts a variable's value into a string.
- Multiple variables can be inserted into one string.
- Backticks support multi-line strings.
- Single and double quotes do not support ${} interpolation.  */

let customerName: string = "Arun";
let paymentId: number = 502;
let amount: number = 4500;
let statuses: string = "Successful";


let result=`Customer : ${customerName}
Payment Id : ${paymentId}
Amount : ${amount}
Payment Status : ${statuses}`

console.log(result)


