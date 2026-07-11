function playMusic(){

let music=document.getElementById("bgMusic");


music.currentTime = 63;


music.play();

}



function checkPassword(){


const password=document.getElementById("password").value;



if(password==="2009"){


sessionStorage.setItem("playEnvelopeMusic","yes");


window.location.href="envelope.html";


}



else{


document.getElementById("message").innerHTML=

"❌ Wrong password. Try again ❤️";


}


}