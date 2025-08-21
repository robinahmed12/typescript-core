// without getter and setter
var person = /** @class */ (function () {
    function person(name) {
        this._name = name;
    }
    Object.defineProperty(person.prototype, "name", {
        get: function () {
            return this._name;
        },
        set: function (newName) {
            if (newName.length > 0) {
                this._name = newName;
            }
            else {
                console.log("name can't be empty");
            }
        },
        enumerable: false,
        configurable: true
    });
    return person;
}());
var p = new person("bob");
console.log(p.name);
p.name = "Alice";
