function sum(x,y){
    let  s = x + y;
    x = x +10;
    console.log(x)
    console.log(s);
}
let x = 10;
console.log(x);
sum(x,7);

// Arrow funs...
let mul = (x,y) =>{
    console.log(x * y);
}
mul(5,6);

// forEach loop is just used on array...
let num = [59,76,76,78,70];
num.forEach((num,idx,arr) =>{
    console.log(num*num,idx,arr);
});

//map loop is also used only for array..

let n = [6,7,5,6,5,9];
let value = n.map((val) => {
    return val;
})
console.log(value);

//filter loop is used to filter value form an array...it gives new array
let numbers = [1,2,3,4,5,6,7,8,9];
let filterArr = numbers.filter((val) => {
    return val % 2 !== 0;
})
console.log(filterArr);

// reduce method ...
let result = [5,76,3,76,6];
const max = result.reduce((rest,crr) =>{
    return rest > crr ? rest : crr;
})
console.log(max);