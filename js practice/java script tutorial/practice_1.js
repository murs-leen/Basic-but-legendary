// premitive data types (nn bb ss u)
let a = null;
let b = 342;
let c = true;
let d = BigInt("567") + BigInt("3");
let e = 'zahid';
let f = Symbol('this is symbol');
let g ;
console.log(a, b, c, d, e, f, g);

// objects

const item = {
    name: 'zahid',
    age: '19 years',
}
item['name'] = 'zubiar';
item['class'] = '12';

// console.log(item['name']) or console.log(item.name,item.age)
console.log(item)
