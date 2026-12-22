// if - else statement
/**
 * Syntax:
 *
 * if (condition){
 * // code
 * } else{
 * // code
 * }
 */

const marks = 50;

if (marks >= 40) {
  console.log("You are pass");
} else {
  console.log("You are fail");
}

const gpa = 0;

// if-else ladder
if (gpa >= 3) {
  console.log("A");
} else if (gpa < 3 && gpa >= 2) {
  console.log("B");
} else if (gpa < 2 && gpa >= 1) {
  console.log("C");
} else {
  console.log("D");
}

// nested if-else statement
if (marks >= 40) {
  console.log("You are pass");

  if (marks >= 80) {
    console.log("Distinction");
  } else if (marks < 80 && marks >= 60) {
    console.log("First division");
  } else {
    console.log("Second division");
  }
} else {
  console.log("You are fail");
}

// switch statement

const gender = "F";

switch (gender) {
  case "M":
    console.log("You are male");
    break;

  case "F":
    console.log("You  are female");
    break;

  default:
    console.log("You are third gender");
    break;
}

// ternary operator
// syntax: condition ? true case : false case;

marks >= 40 ? console.log("You are pass") : console.log("You are fail");
