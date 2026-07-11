function openPhoto(src){

document.getElementById("viewer").style.display="flex";

document.getElementById("bigPhoto").src=src;

}



function closePhoto(){

document.getElementById("viewer").style.display="none";

}

function playMusic(event){

event.stopPropagation();


let music = document.getElementById("bgMusic");


music.currentTime = 52;


music.play();

}