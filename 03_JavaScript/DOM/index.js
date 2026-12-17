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

// tagName
const list = document.querySelector('li')
console.log(list)

// className
const div = document.querySelector('.div')
console.log(div)

// idName
const id = document.querySelector('#para')
console.log(id)


const li = document.querySelectorAll('li')
console.log(li)
li.forEach(function(li, index){
    li.style.color = 'blue'
})

const btn = document.createElement('button')
btn.textContent = 'click me'
console.log(btn)
document.body.append(btn)

btn.setAttribute('id', 'btn')
btn.setAttribute('style', 'border:5px solid red; padding:10px;')
btn.setAttribute('onclick', 'submit()')

function submit(){
    alert('submitted successfully')
}

document.getElementById('submit').addEventListener('click', function(){
    alert('using Event Listener')
})

document.getElementById('registerForm').addEventListener('submit', function(event){
    event.preventDefault();
    document.getElementById('formResult').textContent = 'Registration Successfully'
})

document.getElementById('email').addEventListener('mouseover', function(){
    email.setAttribute('title', 'email')
}) 