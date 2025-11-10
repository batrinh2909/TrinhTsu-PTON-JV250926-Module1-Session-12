//Ex01
// let F=Number(prompt("Enter temperature in Fahrenheit: "));
// let C=(F-32)*5/9;
// console.log(`Temperature in Celsius is: ${C.toFixed(2)}°C`);

//Ex02
// let m=Number(prompt("Enter Meters : "));
// let fT=m*3.2808;
// console.log(`Length in Feet is: ${fT} ft`);

//Ex03
// let a=Number(prompt("Enter side a of the square: "));
// let area=a*a;
// if(a>=0){
// console.log(`Area of the square is: ${area} sq.units`);
// }else{
//     console.log("Invalid input");}

//Ex04
// let a=Number(prompt("Enter side a of the rectangle: "));
// let b=Number(prompt("Enter side b of the rectangle: "));
// let area=a*b;
// if(a>=0 && b>=0){
// console.log(`Area of the rectangle is: ${area} sq.units`);
// }else if(a=0 || b<=0){
//     console.log("Invalid input");
// }else{
//     console.log("Invalid input");}

//Ex05
// let a=Number(prompt("Enter side a of the triangle: "));
// let b=Number(prompt("Enter side b of the triangle: "));
// let area=0.5*a*b;
// if(a>=0 && b>=0){
// console.log(`Area of the triangle is: ${area} sq.units`);
// }else if(a=0 || b<=0){
//     console.log("Invalid input");
// }else{
//     console.log("Invalid input");}

//Ex06
// let a=Number(prompt(`Enter number a first degree equation (ax + b = 0): `));
// let b=Number(prompt(`Enter number b first degree equation (ax + b = 0): `));
// if(a!==0){
//     let x=-b/a;
//     console.log(`The solution of the equation is: x = ${x}`);
// }else if(a===0 && b===0){
//     console.log("The equation has infinitely many solutions.");
// }else if(a===0 && b!==0){
//     console.log("The equation has no solution.");
// }else{
//     console.log("Invalid input");
// }

//Ex07
// let a = Number(
//   prompt(`Enter number a second degree equation (ax^2 + bx + c = 0): `)
// );
// let b = Number(
//   prompt(`Enter number b second degree equation (ax^2 + bx + c = 0): `)
// );
// let c = Number(
//   prompt(`Enter number c second degree equation (ax^2 + bx + c = 0): `)
// );
// if (a === 0) {
//   if (b !== 0) {
//     let x = -c / b;
//   }
//   console.log(`The equation is linear. The solution is: x = ${x}`);
// } else if (b === 0 && c === 0) {
//   console.log("The equation has infinitely many solutions.");
// } else if (b === 0 && c !== 0) {
//   console.log("The equation has no solution.");
// } else if (a !== 0) {
//   let D = b * b - 4 * a * c;
// } else if (D > 0) {
//   let x1 = (-b + Math.sqrt(D)) / (2 * a);
//   let x2 = (-b - Math.sqrt(D)) / (2 * a);
//   console.log(
//     `The equation has two distinct real roots: x1 = ${x1}, x2 = ${x2}`
//   );
// } else if (D === 0) {
//   let x = -b / (2 * a);
//   console.log(`The equation has one real root: x = ${x}`);
// } else if (D < 0) {
//   console.log("The equation has no real roots.");
// } else {
//   console.log("Invalid input");
// }

//Ex08
// let yearOld = Number(prompt("How old are you? "));
// if (yearOld < 0) {
//   console.log("Invalid input");
// } else if (yearOld <= 120 && yearOld >= 0) {
//   console.log(`You are ${yearOld} years old.`);
// } else {
//   console.log("Invalid input");
// }
