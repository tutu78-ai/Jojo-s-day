function openEnvelope(){


let envelope=document.querySelector(".envelope");


envelope.classList.add("open");



setTimeout(function(){


window.location.href="letter.html";


},3000);


}



function playMusic(event){


event.stopPropagation();


let music=document.getElementById("bgMusic");


music.currentTime=36;


music.play();


}