// Given an integer n, return a counter function. This counter function initially
// returns n and then returns 1 more than the previous value every subsequent time it
// is called (n, n + 1, n + 2, etc).
function Counter(n) {
  return function counter() {
    return n++;
  };
}

let count=Counter(1)
console.log(count())
console.log(count())
console.log(count())
console.log(count())
