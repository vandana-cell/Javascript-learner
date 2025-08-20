function factorial(n) {
  if (n < 0) return 'Invalid input';

  let result = 1;
  for (let i = 2; i <= n; i++) {
    result = result * i; // or use result *= i;
  }
  return result;
}

console.log(factorial(5)); // Output: 24
console.log(factorial(10)); // Output: 120