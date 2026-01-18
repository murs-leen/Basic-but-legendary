let input = document.getElementById('text-input');
let button = document.getElementById('click');
button.onclick = function(){
    var boxs = document.getElementsByClassName('boxs')
    var person_index = input.value;
    boxs[0].innerHTML = database[person_index]['name']
    boxs[1].innerHTML = database[person_index] ['age']
}

