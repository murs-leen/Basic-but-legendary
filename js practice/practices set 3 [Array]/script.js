let heroes = ['imran khan','MM Alam', 'Quaid', 'Lyaqat Ali Khan'];
for(let val of heroes){
    console.log(val);
}
console.log(heroes.length);

//practice set...

let marks = [67,87,35,87,89,90];
let sum = 0;
for(let i = 0; i < marks.length; i++){
    sum += marks[i];
}
console.log(`Total marks = ${sum}`);
let avg = sum / marks.length;
console.log(`Average marks of the class = ${avg}`);

//practice set 2..

let prices = [800,900,690,950,870,980];
let disc = 0;
for(let val of prices){
    console.log("Actual price:",val);
    disc = val * (10/100);
    let totalPrice = val - disc;
    console.log(`After 10% off price = ${totalPrice}`);
}