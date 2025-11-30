let menuBtn= document.querySelector('.menu');
let sidebar=document.querySelector('.sidebar');
let container=document.querySelector('.container');

menuBtn.addEventListener('click',()=>{
    sidebar.classList.toggle('small-sidebar');
    container.classList.toggle('large-container');
})

