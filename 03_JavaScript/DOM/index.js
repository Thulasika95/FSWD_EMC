const h1 = document.getElementById('h1');
console.log(h1);
// h1.textContent = "From textContent";
h1.innerText = "From innerText";

const para = document.getElementById('para');
console.log(para);
para.innerHTML = "<b>Hello from JavaScript</b>"

const div_style = document.getElementsByClassName('div');
console.log(div_style);
// div_style[0].style.color = 'red';
for(let i=0; i<div_style; i++){
    div_style[i].style.color = 'red'
}

const tagName = document.getElementsByTagName('li')
console.log(tagName)
for(let i=0; i<tagName.length; i++){
    tagName[i].style.display = 'inline'
}