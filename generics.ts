
// generics with function

function identity (arg : number): number {
    return arg
}

console.log(identity(6))

function identity2 <T>(arg: T): T {
    return arg
}

console.log(identity2<number>(6))
console.log(identity2<string>("my name"))

// t is generic type variable


// generics with array

function getFirstElements<T>(arr: T[]): T {
    return arr[0];

}
console.log(getFirstElements<number>([10, 20, 30]))

// generics in interface 

interface Box<T>{
    content: T
} 

let box1 : Box<string> = {
    content: "Hello"
}
console.log(box1.content);

let box2 : Box<number> = {
    content: 42
}
console.log(box2.content);



// 

 