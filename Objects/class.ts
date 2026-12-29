// Class

// Class is an BluePrint for creating objects with shared properties and methods.
// Class is a Instance of an object that defines the structure and behavior of objects created from it.

// Class can have Properties and Methods, which are defined inside the class body.
// We can create multiple instances of a class, each having its own set of properties and methods.

// Class can have a constructor method, which is a special method used to initialize the properties of an object when it is created.
// The constructor method is called automatically when a new instance of the class is created.

class Person {
    name1: string="";
    age1: number=0;


    displayInfo() {
        console.log(`Name: ${this.name1}, Age: ${this.age1}`);
    }

}

const person5 = new Person();
person5.name1 = "David";
person5.age1 = 35;  

console.log(person5.name1); // Output: David
console.log(person5.age1);  // Output: 35


person5.displayInfo(); // Output: Name: David, Age: 35



class Employee {
    name2: string="Kiruba";
    department: string="Testing";

    displayEmployeeInfo() {
        console.log(`Name: ${this.name2}, Department: ${this.department}`);
    }}


 const employee1 = new Employee();
employee1.name2 = "Rahul";
employee1.department = "Development";

employee1.displayEmployeeInfo(); // Output: Name: Rahul, Department: Development

const employee2 = new Employee();

employee2.displayEmployeeInfo(); // Output: Name: Kiruba, Department: Testing