// var reduce = function (nums) {
//   let result = [];
//   for (let i = 0; i < nums.length; i++) {
//     result.push(fn(nums[i]));
//   }
// };
// console.log(reduce([2, 3, 4], fn, 0));
// // , fn, init

let reduce = function (num, fn, init) {
  let acc = init;
  for (let i = 0; i < num.length; i++) {
    acc = fn(acc, num[i]);
  }
  return acc;
};
function fn(acc, curr) {
  return acc + curr;
}
console.log(reduce([2, 4, 5], fn, 2));
