// Final birthday page
function playMusic(event){

event.stopPropagation();


let music = document.getElementById("bgMusic");


music.currentTime = 63;


music.play();

}