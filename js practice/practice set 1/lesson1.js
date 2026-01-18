// let a = 5;
// let b = 10;
// console.log('a =',a,'& b =',b)
// console.log('a + b =',a + b);

// let c = 5;
// let d = 10;
// if(c >= d){
//     console.log('True')
// }
// else{
//     console.log('False')
// }

// let num = prompt('Enter a number');
// if(num % 5 === 0 ){
//     console.log('Number is multiple of five..')
// }
// else{
//     console.log('Number is not multiple of five..')
// }


// let dic1 = Number(prompt("num1"));
// let dic2 = Number(prompt("num2"));
// let sum = dic1 + dic2;
// if(sum%2 != 0)
//     if(sum > 8){
//         console.log("1 chocolats and odd");
//     }else{
//         console .log("2 chocolats");
//     }
// else{
//     console.log("icecrem");
// }

// pbm 2
// let num;
// sum = 0;
// let i = 0;
// while (i < 5) {
//     num = Number(prompt("num"));
//     sum = sum + num;
//     i++;
// }
// console.log(sum);
// if(sum%3 == 0 && sum%2 != 0){
//     console.log("wins!");
// }
// else{
//     console.log("loss!");
// }

// pbm3

// let dic = Number(prompt("num"));
// let sum = 0;
// while(dic != 1){
//     sum = sum + dic;
//     dic = Number(prompt("num"));
// }
// console.log(sum);



//pbm1
// let num = 0;
// while(num <= 5){
//     pd = num * num;
//     console.log(num, pd);
//     num ++;
// }

// let _num = prompt("num");
// let fact = 1;
// let i = 1;
// while(i <= _num){
//     fact = fact * i;
//     i++;
// }
// console.log(fact);

const prompt = require('prompt-sync')();  // Importing prompt-sync for taking user input

let max1 = -2147483648, max2 = -2147483648, max3 = -2147483648; // Initialize max1, max2, max3 with a very low value
let i = 1;

while (i <= 5) {
    let num = parseInt(prompt("Enter a number: "));  // Take user input and convert it to an integer

    if (num > max1) {
        max3 = max2;
        max2 = max1;
        max1 = num;
    } else if (num > max2 && num !== max1) {
        max3 = max2;
        max2 = num;
    } else if (num > max3 && num !== max1 && num !== max2) {
        max3 = num;
    }
    i++;
}

console.log("\n1st Maximum: " + max1);
console.log("2nd Maximum: " + max2);
console.log("3rd Maximum: " + max3);
