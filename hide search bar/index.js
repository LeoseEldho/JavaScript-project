let container=document.querySelector('.container')
let btn=document.querySelector('.btn')
let input=document.querySelector('.input')

btn.addEventListener('click',()=>{
    container.classList.toggle('active')
    input.focus()
})
