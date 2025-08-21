// parent class

abstract class Person {
    name: string;
    age: number


    constructor(name: string , age: number) {
        this.name= name
        this.age=age
    }


    // normal method
    greet(): void {
        console.log(`hello, my name is ${this.name}`)
    }

    // abstract method

    abstract work(): void
}

// child class
class Employee extends Person {
    jobTitle: string


    constructor(name: string , age: number , jobTitle: string){
        super(name ,age)
        this.jobTitle = jobTitle
    }

    // here must implemented abstract method 

    work(): void {
        console.log(`this ism e ${this.name} working as a ${this.jobTitle}`)
    }
}

let emp = new Employee("robin", 39, "designer")
emp.greet()
emp.work()
