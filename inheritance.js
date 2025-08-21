// class Employee extends Person {
//     jobTitle: string;
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
var Person = /** @class */ (function () {
    function Person(name, age) {
        this.name = name;
        this.age = age;
    }
    Person.prototype.greet = function () {
        console.log("Hello, my name is ".concat(this.name, " and I am ").concat(this.age, " years old."));
    };
    return Person;
}());
// Child class
var Employee = /** @class */ (function (_super) {
    __extends(Employee, _super);
    function Employee(name, age, jobTitle) {
        var _this = _super.call(this, name, age) || this; // calls Person's constructor
        _this.jobTitle = jobTitle;
        return _this;
    }
    Employee.prototype.work = function () {
        console.log("".concat(this.name, " is working as a ").concat(this.jobTitle, "."));
    };
    return Employee;
}(Person));
// Create an Employee object
var emp = new Employee("Bob", 30, "Developer");
emp.greet(); // inherited from Person
emp.work(); // defined in Employee
