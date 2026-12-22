const description = document.querySelector('.description');
const text = description.textContent.trim();
description.textContent = "";

let index = 0;
function write(){
    if (index < text.length){
        description.textContent += text[index];
        index++;
        setTimeout(write, 35);
    }
    else{
        description.classList.add('none');
    }
}

    setTimeout(write, 800);
