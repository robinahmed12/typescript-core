var Person = /** @class */ (function () {
    function Person(name, age) {
        this.name = name;
        this.age = age;
    }
    Person.prototype.greet = function () {
        console.log("Hello my name is ".concat(this.name, " i am ").concat(this.age, " years old"));
    };
    return Person;
}());
var user = new Person("Alice", 25);
user.greet();
