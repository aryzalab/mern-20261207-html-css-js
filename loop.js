// start point, condition, increment/decrement

/**
 * Loop: repeating over and over, doing same thing
 * 1. for (for of)
 * 2. while
 * 3. do while - exit control
 */

/**
 * Array methods
 * 1. forEach
 * 2. map
 * 3. filter
 * 4. find
 * 5. sort
 * 6. reduce
 * 7. some
 * 8. every
 * 9. includes
 */

console.log(1 * 1);
console.log(2 * 2);
console.log(3 * 3);

/**
 * syntax:
 *
 * for (start point; condition; increment/decrement) {
 * // code
 * }
 */

// Get the sqaure root of number from 1 to 10
console.log("----------------- for loop --------------");

for (let i = 1; i <= 10; i++) {
  console.log(i * i);
}

console.log("----------------- while loop --------------");

let i = 1;

while (i <= 10) {
  console.log(i * i);

  i++;
}

console.log("----------------- do-while loop --------------");

let j = 11;

do {
  console.log(j * j);

  j++;
} while (j <= 10);

const users = [
  "Scarlet",
  "Thomas",
  "Jerry",
  "Mack",
  "Jonas",
  "James",
  "Priya",
  "Raj",
  "Mohan",
  "Sam",
];

for (let x = 0; x < users.length; x++) {
  console.log(users[x]);
}

console.log("----------------- for of loop --------------");

for (const user of users) {
  console.log(user);
}

/**
 * 1. Get the cube of 1 to 10 using for and while loop
 * 2. Create a list of 10 items with random numbers and read them (for e.g: [2,354,567,87,...])
 * 3. From this above list, read the square of those numbers
 */
