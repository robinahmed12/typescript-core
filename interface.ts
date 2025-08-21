let message: string = "Hello TypeScript!";
console.log(message);


interface car {
    brand : string 
    price : number 
    year : number
 handlePrice(): string

}

let car1 : car  = {
    brand: "honda",
    price : 22,
    year: 2002,
    handlePrice: () => {
        return "my name"
    }
   
}

console.log(car1.brand);
