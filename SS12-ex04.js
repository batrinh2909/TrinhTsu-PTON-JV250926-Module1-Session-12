// ex01;
// for (let i = 1; i <= 100; i++) {
//   console.log(i);
//   if (i === 99) {
//     alert("99 reached!");
//   }
// }

// ex02;
// debugger;
// do {
//   temperature = parseInt(prompt("Enter the temperature in Celsius:"));
//   if (temperature > 100) {
//     alert("Warning: High temperature!");
//   } else if (temperature < 20) {
//     alert("Warning: Low temperature!");
//   }
// } while (temperature > 100 || temperature < 20);
// alert("Temperature is within the normal range.");

// ex03;
// const nFib = parseInt(
//   prompt("Enter the number of Fibonacci numbers to generate:")
// );
// let a = 0;
// let b = 1;
// let fibSequence = [a, b];
// for (let i = 2; i < nFib; i++) {
//   let nextFib = a + b;
//   fibSequence.push(nextFib);
//   a = b;
//   b = nextFib;
// }
// console.log(
//   `The first ${nFib} Fibonacci numbers are: ${fibSequence.join(", ")}`
// );

//ex04;
// let a = 0;
// let b = 1;
// let currentFib = 0;
// let found = false;
// while (!found) {
//   if (currentFib > 0 && currentFib % 5 === 0) {
//     console.log(`First Fibonacci number divisible by 5 is: ${currentFib}`);
//     found = true;
//   }
// }

// ex05;
// const N_SUM_FIB = 20;
// let a = 0;
// let b = 1;
// let sum = 1;
// for (let i = 2; i < N_SUM_FIB; i++) {
//   let nextFib = a + b;
//   sum += nextFib;
//   a = b;
//   b = nextFib;
// }
// console.log(`The sum of the first ${N_SUM_FIB} Fibonacci numbers is: ${sum}`);

// ex06;
// const COUNT = 30;
// let count = 0;
// let number = 1;
// let sum = 0;
// while (count < COUNT) {
//   if (number % 7 === 0) {
//     sum += number;
//     count++;
//   }
//   number++;
// }
// console.log(`The sum of the first 30 multiples of 7 is: ${sum}`);

// ex07;
for (let i = 1; i <= 100; i++) {
  let output = "";
  if (i % 3 === 0) {
    output = "Fizz";
  }
  if (i % 5 === 0) {
    output = "Buzz";
  }
  if (i % 3 !== 0 && i % 5 !== 0) {
    output = "FizzBuzz";
  } else {
    output = i;
  }
  console.log(output);
}
