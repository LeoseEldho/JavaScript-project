const panels = document.querySelectorAll('.card');

// panels.forEach(function(panel) {
//     panel.addEventListener('click', function() {
//         removeActiveClasses();
//         panel.classList.add('active');
//     });
// });

// function removeActiveClasses() {
//     panels.forEach(function(panel) {
//         panel.classList.remove('active');
//     });
// }



let remove=(()=>{
    panels.forEach((panel)=>{
        panel.classList.remove('active')
    })
})

let active=((panel)=>{
    remove()
    panel.classList.add('active')
})

panels.forEach((panel)=>{
    panel.addEventListener('click',()=>active(panel))
})