const name = "James";
const address = "Pokhara";
const age = 60;

console.log("Hello I am " + name + " and \nI live in " + address);

// template literals
console.log(
  `Hello I am ${name} and 
   I live in ${address}. 
   I am ${age} years old.`,
);

const user = {
  name: "Ram",
  age: 20,
  address: "KTM",
};

const profile = {
  email: "ram@gmail.com",
  phone: 8945132,
  isAdult: true,
};

// spread operator
const userDetails = { ...user, ...profile };

console.log(userDetails);

const list1 = [12, 21, 12, 12, 12, 1, 21581, 3, 51];
const list2 = [9849, 98, 49, 849, 814, 84, 6, 4, 68, 41];

const finalList = [...list1, ...list2];

console.log(finalList);

// destructuring array/object

const student = {
  name: "John",
  class: 5,
  section: "D",
  batch: 2025,
  roll: 65,
  address: "Dharan",
  age: 20,
  phone: 897410456,
  faculty: "BBS",
};

console.log(student.name);

console.log(student.section);

const stdName = student.name;
const stdSection = student.section;

// object destructuring

const { section, batch, roll, name: studentName, faculty } = student;

console.log(section);
console.log(batch);
console.log(studentName);

const primeList = [2, 3, 5, 7, 11, 13, 17, 19, 23];

const firstItem = primeList[0];
const secondItem = primeList[1];

console.log(firstItem, secondItem);

// array destructuring
const [prime1, prime2, prime3] = primeList;

console.log(prime1, prime2, prime3);

// rest operator
const { address: studentAddress, phone, ...bio } = student;

console.log(bio);

const [primefirst, primesecond, ...remainingPrime] = primeList;

console.log(remainingPrime);

// function sum(a, b) {
//   return a + b;
// }

// arrow function

// const sum = (a, b) => {
//   return a + b;
// };

const sum = (a, b) => a + b;

const square = (num) => num * num;

console.log(sum(56, 89));
console.log(sum(585, 132));
