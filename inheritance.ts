// class Employee extends Person {
//     jobTitle: string;

//     constructor(name: string , age: number , jobTitle: string  ) {
//         super(name, age);
//         this.jobTitle = jobTitle;
//     }

//     work(): void {
//         console.log(`${this.name} is working as ${this.jobTitle}`);
//     }
// }

// let emp = new Employee("bob", 30, "developer");
// emp.greet(); 
// emp.work(); 



// Parent class
class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    greet(): void {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
}

// Child class
class Employee extends Person {
    jobTitle: string;

    constructor(name: string , age: number , jobTitle: string) {
        super(name, age); // calls Person's constructor
        this.jobTitle = jobTitle;
    }

    work(): void {
        console.log(`${this.name} is working as a ${this.jobTitle}.`);
    }
}

// Create an Employee object
let emp = new Employee("Bob", 30, "Developer");

emp.greet(); // inherited from Person
emp.work();  // defined in Employee


