// Write a function createHelloWorld. It should return a new function that always returns "Hello World".

function createHelloWorld() {
  return function Hello() {
    return "Hello World";
  };
}
const Hello = createHelloWorld();
console.log(Hello());
