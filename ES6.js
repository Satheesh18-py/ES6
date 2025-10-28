// Using let and const
const name = "Satheesh";
let age = 25;

// Using Template Literals
console.log(My name is ${name} and I am ${age} years old.);

// Function with default parameters
function greet(user = "Guest", time = "morning") {
  return Good ${time}, ${user}!;
}

console.log(greet());
console.log(greet("Satheesh", "evening"));


//ES6 2

// Array Destructuring
const fruits = ["apple", "banana", "mango"];
const [first, second, third] = fruits;
console.log(first, second, third);

// Object Destructuring
const person = { name: "John", age: 30, city: "Chennai" };
const { name, age, city } = person;
console.log(name, age, city);

// Copying an array using Spread Operator
const numbers = [1, 2, 3];
const copiedNumbers = [...numbers, 4, 5];
console.log(copiedNumbers);

// Function using Rest Operator
function sum(...nums) {
  return nums.reduce((total, n) => total + n, 0);
}

console.log(sum(1, 2, 3, 4, 5));


//ES6 3


// Concise Arrow Function
const square = n => n * n;
console.log(square(5));

// Simple Class with Constructor and Method
class Car {
  constructor(brand, model) {
    this.brand = brand;
    this.model = model;
  }

  showDetails() {
    console.log(Car: ${this.brand} ${this.model});
  }
}

const myCar = new Car("Toyota", "Innova");
myCar.showDetails();