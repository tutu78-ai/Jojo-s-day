function createHeart(){

const heart = document.createElement("div");

heart.innerHTML="❤️";

heart.className="heart";


heart.style.left=Math.random()*100+"%";

heart.style.animationDuration=
(3 + Math.random()*5)+"s";


document.body.appendChild(heart);



setTimeout(()=>{

heart.remove();

},8000);


}



setInterval(createHeart,500);