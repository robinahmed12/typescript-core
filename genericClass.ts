class Box<T>{
    content: T

    constructor(content: T){
        this.content = content
    }

    getContent():T {
        return this.content
    }
}

let stringBox = new Box<string>("hello")
let numberBox = new Box<number>(32)
console.log(stringBox.getContent )
console.log(numberBox.getContent )