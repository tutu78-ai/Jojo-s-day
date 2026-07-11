const text = 
"Hey my Jojo ❤️\n\n" +
"I just want you to know how special you are to me. " +
"You are my safe space, my happiness, and someone I truly appreciate. " +
"Thank you for all the memories, laughs, and moments we share. " +
"I hope this little surprise reminds you how much you mean to me. 💜\n\n" +
"Happy Birthday my man ❤️";


let index = 0;


function typeWriter(){

if(index < text.length){

document.getElementById("letterText").innerHTML += 
text.charAt(index);

index++;

setTimeout(typeWriter,40);

}

}


typeWriter();



function goToGifts(){

window.location.href="gifts.html";

}

function playMusic(event){

event.stopPropagation();

let music = document.getElementById("bgMusic");

music.currentTime = 20;

music.play();

}