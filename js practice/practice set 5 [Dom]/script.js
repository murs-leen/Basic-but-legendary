let box = document.querySelector('.box');
let box1 = document.querySelector('.box1');
let newBtn = document.createElement('button');//create btn in JS..
let body = document.querySelector('body');
newBtn.innerHTML = 'Click me !';
body.after(newBtn);
box1.classList.add("box2"); //changing class..        
console.log('hello!') ;
window.console.log('hello2');
box.addEventListener("click",function(){
    box1.style.display = 'block';
    console.log('clicked');
})
                                                       
 
     
  
