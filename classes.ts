class Person {
    name: String;
    age: number 


    constructor( name: string , age: number) {
        this.name = name
        this.age = age
    }


    greet(): void {
        console.log(`Hello my name is ${this.name} i am ${this.age} years old`)
    }

}

let user = new Person("Alice" , 25)
user.greet()