function fibonacci(nTerms) {
  if (nTerms <= 0) return [];
  if (nTerms === 1) return [0];

  const fib = [0, 1];
  for (let i = 2; i < nTerms; i++) {
    fib.push(fib[i - 1] + fib[i - 2]);
  }
  return fib;
}
console.log(fibonacci(8));  