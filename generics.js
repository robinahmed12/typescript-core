// generics with function
function identity(arg) {
    return arg;
}
// console.log(identity(6))
function identity2(arg) {
    return arg;
}
// console.log(identity2<number>(6))
// console.log(identity2<string>("my name"))
// t is generic type variable
// generics with array
function getFirstElements(arr) {
    return arr[0];
}
console.log(getFirstElements([10, 20, 30]));
