function factorial(n) {
  if (n < 0) return undefined;      // factorial not defined for negatives
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}
console.log(factorial(12));