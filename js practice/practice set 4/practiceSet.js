// function string(x) {
//   let sum = 0;
//   for (let i = 0; i <= x.length; i++) {
//     if (
//       x[i] == "a" ||
//       x[i] == "e" ||
//       x[i] == "i" ||
//       x[i] == "o" ||
//       x[i] == "u") {
//       sum = sum + 1;
//     }
//   }
//   console.log("Total number of vowels = ", sum);
// }
// let str = "This is a beautifull valley";
// string(str);

// let countVowel = (x) => {
//   let sum = 0;
//     for (let i = 0; i <= x.length; i++) {
//       if (
//         x[i] == "a" ||
//         x[i] == "e" ||
//         x[i] == "i" ||
//         x[i] == "o" ||
//         x[i] == "u") {
//         sum = sum + 1;
//       }
//     }
//     // console.log("Total number of vowels = ", sum);
//     return sum;
// }
// let str = "This is a beautifull valley";
// countVowel(str);
// console.log();

// //practice 2...

// let marks = [80,70,90,67,89,97,96,98];
// let restMarks = marks.filter((val) =>{
//     if(val >= 90){
//       return val;
//     }
// })
// console.log(restMarks);

//practice 3..
// let n = prompt('Enter a number :');
// let arr = [];
// for(let i = 1; i<=n; i++){
//   arr[i-1] = i;
// }
// console.log(arr);

//practice 4..

let n = prompt("Enter a number :");
let arr = [];
for(let i = 1; i<=n; i++){
  arr[i-1] = i;
}

let output = arr.reduce((result,curr) =>{
  return result * curr;
})
console.log(`Factorial of ${n} = `,output);