// Count how many times a specific number appears in an array.

function countOccurences(arr, target) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      count++;
    }
  }
  return count;
}
console.log(countOccurences([3, 4, 57, 23, 12, 3, 3, 12, 1], 3));

// Find the second largest number in an array.
function Largest(arr) {
  let Largest = -Infinity;
  let second = -Infinity;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > Largest) {
      second = Largest;
      Largest = arr[i];
    } else if (arr[i] > second && arr[i] != Largest) {
      second = arr[i];
    }
  }
  return second;
}
console.log(
  `Here is Second Largest Number in Array ${Largest([
    3, 4, 5, 96,

    103, 49, 8, 11,
  ])}`
);
