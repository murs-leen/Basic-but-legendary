let btn = document.querySelector("button");
let body = document.querySelector("body");
let mode = 0;
btn.addEventListener('click',() => {
 if(mode == 0){
        btn.style.backgroundColor = 'black';
        btn.innerText = 'Light mode';
        btn.style.color = 'white';
        body.style.backgroundColor = 'black';
        mode = 1;
        console.log('click1');
    }
    else{
        btn.innerText  = 'Dark mode';
        btn.style.backgroundColor = 'white';
        btn.style.color = 'black';
        body.style.backgroundColor = 'white';
        mode = 0;
        console.log('click2');
    }
})

