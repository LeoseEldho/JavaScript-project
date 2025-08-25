let bg=document.querySelector('.bg');
let loading=document.querySelector('.loading');

let load=0

let time=setInterval(blurring,30);

function blurring(){
    load+=1
    if(load>99){
        clearInterval(time)
        
    }
    loading.innerHTML=load
    loading.style.opacity=scale(load,0,100,1,0)
    bg.style.filter=`blur(${scale(load,0,100,30,0)}px)`
}
                

const scale = (num, in_min, in_max, out_min, out_max) => {
  return ((num - in_min) * (out_max - out_min)) / (in_max - in_min) + out_min
}