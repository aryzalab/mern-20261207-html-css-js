/**
 * Map
 * Filter
 * Find
 * Includes
 * Some
 * Every
 * Sort
 * Reduce
 */
const list = [
  784, 64, 68, 49, 416, 98, 984, 846, 74, 79, 97, 46, 4, 96, 84, 63, 86, 47,
];

console.log(list);

const doubleList = [];

for (let i = 0; i < list.length; i++) {
  const doubledValue = list[i] * 2;

  doubleList.push(doubledValue);
}

console.log("----------------- double list ------------------");
console.log(doubleList);

/**
 * Map: array.map() => array
 * [a,b,c] => map => [x,y,z]
 */

const dblMappedList = list.map((num) => num * 2);

// function (num) {
//   return num * 2;
// }

// (num) => num * 2;

console.log(dblMappedList);

/**
 * Filter: array.filter() => array
 * [a,b,c,b,a,a,b] => filter(a) => [b,c,b,b]
 */

const hundredsList = [];

for (let i = 0; i < list.length; i++) {
  if (list[i] > 100) {
    hundredsList.push(list[i]);
  }
}

console.log(hundredsList);

const filteredList = list.filter((num) => num > 100);

console.log(filteredList);

// sort
// asc: a-b, desc: b-a

list.sort((a, b) => b - a);

console.log(list);

/**
 * Find: array.find() => value
 * [a,b,c,b,a,a,b] => find(c) => c
 */

const posts = [
  { id: 1, title: "The walking dead", year: 2005 },
  { id: 2, title: "Avengers", year: 2012 },
  { id: 3, title: "Imitation game", year: 2015 },
  { id: 4, title: "Sherlock Holmes", year: 2006 },
  { id: 5, title: "Forest gump", year: 1998 },
];

// find movie by id where id = 2

const foundItem = posts.find((item) => item.id == 4);

console.log(foundItem);

posts.sort((current, prev) => current.title.localeCompare(prev.title));

console.log(posts);

/**
 * Includes: array.includes(value) => boolean
 * Some: array.some(()=> condition) => boolean
 * Every: array.every(()=> condition) => boolean
 */

const values = [5, 8, 9, 2, 47, 32, 45, 58];

console.log(values.includes(32));

console.log(values.some((item) => item > 10)); // OR

console.log(values.every((item) => item > 10)); // AND

console.log(values.join("-"));

const nestedList = [
  [13, 34, 65, 457, 7, 69, 69],
  [[352, 75, 9], [12, 456], 34, 7754, 7645, 75],
  7,
  756,
  89,
];

console.log(nestedList.flat(Infinity));

// Reduce

// find the total sum  of numbers of the list

const numList = [12, 2, 21, 23, 35, 13, 4, 384, 315, 115, 65, 11, 145];

let totalSum = 0;

for (let i = 0; i < numList.length; i++) {
  totalSum = totalSum + numList[i];
}

console.log("totalSum", totalSum);

const reducedList = numList.reduce((total, item) => {
  total = total + item;

  return total;
}, 0);

console.log("reducedList", reducedList);

const addressList = [
  "Dharan",
  "KTM",
  "Pokhara",
  "KTM",
  "Itahari",
  "Biratnagar",
  "Lalitpur",
  "Dharan",
  "KTM",
  "Itahari",
  "Lalitpur",
  "Dharan",
  "Pokhara",
  "KTM",
  "KTM",
  "Itahari",
  "Pokhara",
  "KTM",
  "Biratnagar",
  "Lalitpur",
  "Biratnagar",
  "Lalitpur",
  "Dharan",
  "Itahari",
  "Biratnagar",
  "Lalitpur",
  "Biratnagar",
  "KTM",
  "Itahari",
  "Lalitpur",
  "Dharan",
  "KTM",
  "Itahari",
  "Biratnagar",
];

/**
 * {
 *  cityName:  123 // count
 * }
 */

const addressCount = addressList.reduce((acc, city) => {
  acc[city] = (acc[city] ? acc[city] : 0) + 1;

  return acc;
}, {});

console.log("address count", addressCount);
