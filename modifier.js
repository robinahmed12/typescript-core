var User = /** @class */ (function () {
    function User(email, age, nidNum, location) {
        this.email = email;
        this.age = age;
        this.nidNum = nidNum;
        this.location = location;
    }
    User.prototype.userInfo = function () {
        console.log("my email ".concat(this.email, " my age ").concat(this.age));
    };
    return User;
}());
var person1 = new User("h@h.com", 23, 12345, "cumuli");
person1.userInfo();
