debugger;
const numOfPrimes = Number(
  prompt("Enter the number of prime numbers to find:")
);
let primesFound;
let currentNumber = 2; // Start checking for primes from the first prime number 2
let primeNumbers = [];
function checkNumberIsPrime(numb) {
  if (numb < 2) return false;
  for (let i = 2; i <= Math.sqrt(numb); i++) {
    if (numb % i === 0) {
      return false;
    }
  }
  return true;
}
while (primesFound < numOfPrimes) {
  if (checkNumberIsPrime(currentNumber)) {
    primeNumbers.push(currentNumber);
    primesFound++;
  }
  currentNumber++;
}
