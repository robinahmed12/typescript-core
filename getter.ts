// without getter and setter 


class person1 {
    name: string

    constructor(name: string) {
         this.name = name
    }   
}


 let p1 = new person1("bob")
    console.log(p1.name);
    





// with getter and setter
class person {
  private _name: string;

  constructor(name: string) {
    this._name = name;
  }

  get name(): string {
    return this._name;
  }

  set name(newName: string) {
    if (newName.length > 0) {
      this._name = newName;
    } else {
      console.log("name can't be empty");
    }
  }
}

let p = new person ("bob")
console.log(p.name)
p.name = "Alice"
console.log(p.name);



