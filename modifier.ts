class User {
  public email: string;
  age: number;
  private nidNum: number;
  location: string;

  constructor(email: string, age: number, nidNum: number, location: string) {
    this.email = email;
    this.age = age;
    this.nidNum = nidNum;
    this.location = location;
  }

  userInfo(): void {
    console.log(`my email ${this.email} my age ${this.age}`)
  }
  
}

let person1 = new User("h@h.com" , 23, 12345, "cumuli")
person1.userInfo() 