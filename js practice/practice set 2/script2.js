let lenght =Number(prompt("enter lenght")) ;
let width =Number(prompt("enter width ")) ;
let num,per,both,a,p,i = 0;
const Area = ()=>{
     a = lenght * width;
     console.log("area =",a);
}
const perimeter = ()=>{
    p = 2 * (lenght + width);
    console.log("perimeter = ",p);
}
while(i <= 4){
     num =Number(prompt("enter number")) 
     if(num == 1){
        perimeter();
     }
     else 
     if(num == 2){
        Area();
     }
     else
     if(num == 3){
        Area();
        perimeter();
     }
     i++
}
console.log("good bye....");

// prime numbers.........