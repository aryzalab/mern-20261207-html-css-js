// print in console
console.log("Hello world");
console.error("Error from app");
console.warn("Something is deprecated");
console.info("Hello from info");

// Variable: memory element | const, let, var
// Syntax: let/const/var <variableName> = <value>

const username = "Ram"; // string
console.log(username);

let age = 20;
age = 50;
age = "Hello";
console.log(age);

// never use this
var address = "Dharan";
console.log(address);

// Data types
/**
 * 1. String: "Ram", "Itahari"
 * 2. Number: 212, 3.056, -234
 * 3. BigInt: Large number
 * 4. Boolean: true, false
 * 5. null: nullable value
 * 6. undefined: no value set
 * 7. Object: {key:value}
 * 8. Array/List: [12,3245,7,"asdf"]
 */

const studentName = "Tony Stark"; // string
const studentEmail = "tony@gmail.com"; // string
const roll = 23; // number
const socialSecurityNumber = 78494168846516486n; // big int
const gpa = 3.9; // number
const marks = "89"; // string
const isPass = true; // boolean
const spouse = null; // null

let test; // undefined

// Object
const profile = {
  phone: 897484135,
  gender: "Male",
  isAdult: true,
  section: null,
  address: {
    city: "KTM",
    street: "Anamnagar",
    toleNo: 5,
  },
};

console.log(profile);
console.log(profile.gender);
console.log(profile.address.city);

// Array/List, array position (index) starts at 0

const list = [
  "tony",
  "thor",
  "hulk",
  "peter",
  123,
  897,
  3.26,
  true,
  null,
  { role: "ADMIN" },
  [153, 652, 231, 2],
];

console.log(list);
console.log(list[3]);
console.log(list[9].role);
console.log(list[10][0]);

// Operators
/**
 * 1. Arithmetic operators: +, -, *, /, %, ++ (increment by 1), -- (decrement by 1)
 * 2. Relational operators: >, <, >=, <=, !=, ==, ===, !==
 * 3. Logical operators:  AND (&&), OR (||), NOT(!)
 */

console.log(8 + 5);
console.log(8 - 5);
console.log(8 * 5);
console.log(8 / 5);
console.log(15 % 6); // remainder

let num = 10;
num++; // increment by 1

console.log(num); // 11

num--; // decrement by 1

console.log(num); // 10

// Relational operators
console.log(10 > 9); // true
console.log(10 > 11); // false
console.log(10 > 10); // false
console.log(10 >= 10); // true
console.log(10 < 9); // false
console.log(10 == 9); // false
console.log(10 == 10); // true
console.log(10 != 10); // false
console.log(10 != 9); // true

console.log(10 == "10"); // true
console.log(10 === "10"); // false

// Logical operators
// AND
console.log(true && false); // false
console.log(true && true && true); // true
console.log(num > 5 && num <= 10); //false

// OR
console.log(true || false); // true
console.log(num > 5 || num < 10); // true

// NOT
console.log(!true); // false
console.log(!(num > 5)); // false
