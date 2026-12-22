// function: do some specific task

/**
 * function <name> (<optional parameter>){
 * // code
 * }
 */

function greeting(name) {
  console.log("Hello good morning " + name);
}

greeting("Hari"); // function call
greeting("Ram");
greeting("Sita");
greeting("Gita");

function sum(num1 = 0, num2 = 0) {
  console.log(num1 + num2);
}

sum(45, 8);
sum(14564, 468);
sum(1232);

function square(num = 0) {
  const result = num * num;

  return result;
}

const squaredNum = square(16);

console.log(squaredNum);

// square the number and add some random number
sum(squaredNum, 1456);
