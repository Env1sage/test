// Run: tsc 10_typescript_basics.ts && node 10_typescript_basics.js
export {};

// 1. Basic Types
let studentName: string = "Alice";
let age: number = 20;
let isStudent: boolean = true;

// 2. Array & Tuple
let marks: number[] = [80, 90, 70];
let info: [string, number] = ["Alice", 20];

// 3. Enum
enum Day { Mon, Tue, Wed }
let today: Day = Day.Mon;

// 4. Interface
interface Student {
  name: string;
  age: number;
  course?: string;   // optional
}
let s: Student = { name: "Bob", age: 21, course: "BCS" };

// 5. Class
class Animal {
  name: string;
  constructor(name: string) { this.name = name; }
  speak(): string { return this.name + " makes a sound"; }
}
class Dog extends Animal {
  speak(): string { return this.name + " barks"; }
}
let d = new Dog("Buddy");
console.log(d.speak());

// 6. Function with types
function add(a: number, b: number): number { return a + b; }
const greet = (n: string): string => "Hello " + n;

// 7. Generics
function identity<T>(val: T): T { return val; }
console.log(identity<string>("Hello"));
console.log(identity<number>(42));

console.log(studentName, age, isStudent, marks, s.name, add(3, 4), greet("Alice"));
