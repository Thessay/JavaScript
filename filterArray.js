function filterArray(arr, condition) {
  return arr.filter(condition);
}

console.log(filterArray([1, 2, 3, 4, 5, 6], num => num % 2 === 0));