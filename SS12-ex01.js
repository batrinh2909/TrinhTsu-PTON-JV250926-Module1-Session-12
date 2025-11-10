//Ex01
// let a = Number(prompt("Enter a: "));
// let b = Number(prompt("Enter b: "));
// if (a % b === 0) {
//   console.log(`a is a multiple of b`);
// } else {
//   console.log(`a is not a multiple of b`);
// }

//Ex02
// let age = Number(prompt("Enter your age: "));
// if (age < 15 && age > 0) {
//   console.log("You can't join 10th grade");
// } else if (age >= 15)
// console.log("Welcome to 10th grade"); 
// else {
//   console.log("Invalid age");
// }

//Ex03
// debugger
// let n=parseInt(prompt("Enter a number: "));
// if(n>0){
//     console.log("The number is positive");
// }else if(n<0){
//     console.log("The number is negative");
// }   else{
//     console.log("The number is zero");
// }

//Ex04
// let numberA = Number(prompt("Enter number A: "));
// let numberB = Number(prompt("Enter number B: "));
// let numberC = Number(prompt("Enter number C: ")); 
// if (numberA >= numberB && numberA >= numberC) {
//   console.log(`The largest number is: ${numberA}`);
// }   else if (numberB >= numberA && numberB >= numberC) {
//   console.log(`The largest number is: ${numberB}`);
// } else {
//   console.log(`The largest number is: ${numberC}`);
// }

//Ex05
let midtermScore = Number(prompt("Enter midterm score: "));
let finalScore = Number(prompt("Enter final score: "));
let averageScore = (midtermScore + finalScore) / 2; 
if (averageScore >= 8.5 && averageScore <= 10) {
  console.log("Excellent. Good job!");
} else if (averageScore >= 6.5 && averageScore < 8.5) {
  console.log("Good. Let's try for excellent!");
} else if (averageScore >= 5 && averageScore < 6.5) {
  console.log("Fair. You can do better!");
} else if (averageScore >= 3.5 && averageScore < 5) {
  console.log("Poor. Need more effort! . Let 's join my aftershool class  ");
} else if (averageScore >= 0 && averageScore < 3.5) {
  console.log("Fail. One more change! or You  can study this class one more year!");
} else {
  console.log("Invalid score");
}