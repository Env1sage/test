// 1. Basic Types
let studentName = "Alice";
let age = 20;
let isStudent = true;
// 2. Array & Tuple
let marks = [80, 90, 70];
let info = ["Alice", 20];
// 3. Enum
var Day;
(function (Day) {
    Day[Day["Mon"] = 0] = "Mon";
    Day[Day["Tue"] = 1] = "Tue";
    Day[Day["Wed"] = 2] = "Wed";
})(Day || (Day = {}));
let today = Day.Mon;
let s = { name: "Bob", age: 21, course: "BCS" };
// 5. Class
class Animal {
    name;
    constructor(name) { this.name = name; }
    speak() { return this.name + " makes a sound"; }
}
class Dog extends Animal {
    speak() { return this.name + " barks"; }
}
let d = new Dog("Buddy");
console.log(d.speak());
// 6. Function with types
function add(a, b) { return a + b; }
const greet = (n) => "Hello " + n;
// 7. Generics
function identity(val) { return val; }
console.log(identity("Hello"));
console.log(identity(42));
console.log(studentName, age, isStudent, marks, s.name, add(3, 4), greet("Alice"));
export {};
