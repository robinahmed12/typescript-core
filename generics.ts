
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