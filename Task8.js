// Return the square of a number
function square(num) {
  return num * num;
}
console.log(`Here is Square ${square(4)}`);
/////************* */
/// Count vowels in a string
function Vowel(str) {
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (
      str[i] === "a" ||
      str[i] === "e" ||
      str[i] === "i" ||
      str[i] === "o" ||
      str[i] === "u" ||
      str[i] === "A" ||
      str[i] === "E" ||
      str[i] === "I" ||
      str[i] === "O" ||
      str[i] === "U"
    ) {
      count++;
    }
  }
  return count;
}
console.log(`Here is Vowel Count ${Vowel("Fahad Azhar")}`);

//////**********/////////////////

// Reverse a string
function Reveresd(str) {
  let rev = "";
  for (let i = str.length - 1; i >= 0; i--) {
    rev += str[i];
  }
  return rev;
}
console.log(`Here is Reverse of Sting ${Reveresd("WAJI")}`);

//////////////************ *//////////////////////

//  Find largest number in array
function Largest(arr) {
  let Largest = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > Largest) {
      Largest = arr[i];
    }
  }
  return Largest;
}
console.log(
  `Here is Largest Number in Array ${Largest([3, 4, 5, , 96, 49, 8, 11])}`
);

////////////////////****************/// */

// Sum of numbers in array
function Sum(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}
console.log(`Here is sum of Numbers in array ${Sum([2, 3, 4, 5, 6, 101])}`);
