//ex01
function inDayFibonacci(n) {
  if (n <= 0) {
    console.log("Vui lòng nhập số nguyên dương lớn hơn 0.");
    return;
  }

  let a = 0;
  let b = 1;
  let ketQua = [];

  if (n >= 1) {
    ketQua.push(a);
  }
  if (n >= 2) {
    ketQua.push(b);
  }

  for (let i = 3; i <= n; i++) {
    let next = a + b;
    ketQua.push(next);
    a = b;
    b = next;
  }

  console.log(`Dãy Fibonacci (${n} phần tử): ${ketQua.join(", ")}`);
}
