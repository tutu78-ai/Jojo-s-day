function playMusic(event){

event.stopPropagation();

let music = document.getElementById("bgMusic");

music.currentTime = 2;

music.play();

}