let Name = "ZahidMursleen";
let len  = 0;

//for-of loop...is used for string & array

for(let val of Name){
    console.log("val = ",val);
    len++;
}
console.log("size of string = ",len);

//for-in loop ...is used for objects

const student = {
    name:'Zahid Mursleen',
    Rollno:26,
    cgpa:4.6,
    isPass:true
}
for(let key in student){
    console.log("key = ",key ," value = ",student[key]);
}
//practice 
let gameNum = 25;
let num = prompt('Guess a number ');
while(num != 25){
    num = prompt('Guess a nmber');
}
console.log('you guess the correct no....');

//Strings...




