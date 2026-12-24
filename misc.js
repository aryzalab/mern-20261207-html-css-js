// js hoisting

console.log(bio);

var bio = "I am a dev";

hello();

//   String methods

const text = "Ram: Hello I am learning MERN Stack ";

/**
 * trim():  remove spaces, esp from user input
 * toLowerCase(): covert all text in small letters
 * toUpperCase(): covert all text in capital letters
 * includes(): find a word  in text
 * split(): parse text
 * slice(): subtext
 */

console.log(text);
console.log(text.trim());
console.log(text.toLowerCase().trim());
console.log(text.toUpperCase());
console.log(text.includes("MERN"));
console.log(text.includes("Laravel"));
console.log(text.split(":"));
console.log("hello-world-1345".split("-"));
console.log(text.slice(0, 8));

// Math properties
console.log(Math.PI);
console.log(Math.E);
console.log(Math.LN10);

console.log(Math.round(6.8)); // 7
console.log(Math.round(6.4)); // 6
console.log(Math.ceil(6.8)); // 7
console.log(Math.ceil(6.4)); // 7
console.log(Math.floor(6.4)); // 6
console.log(Math.floor(6.999999)); // 6
console.log(Math.trunc(6.8864684444)); // 6
console.log(Math.min(86, 138, 4986, 616, 641, 618, 8, 86, 84, 6816, 67));
console.log(Math.max(86, 138, 4986, 616, 641, 618, 8, 86, 84, 6, 67));
console.log(Math.trunc(Math.random() * 10));

const name = "Ram"; // global scope

console.log(name);

if (true) {
  const age = 50; // local/block scope

  console.log(age);
  console.log(name); // Ram
}

function greet() {
  const age = 10;
  console.log(age);
  console.log(name);
}

greet();

function hello() {
  console.log("Hello world");
}

// misc

console.log(10 + 5); // 15 - number
console.log(10 + "5"); // 105 - string
console.log(10 - 5); // 5 - number
console.log(10 - "5"); // 5 - number
