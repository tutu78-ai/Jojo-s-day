const reasons=[

"I love your smile ❤️",

"I love the way you make me laugh 💜",

"I love how special you make me feel",

"I love our memories together",

"I love your kindness",

"I love your heart",

"I love how you always make me happy",

"I love talking to you",

"I love your little jokes",

"I love your personality",

"I love your hugs",

"I love your support",

"I love your patience",

"I love how you understand me",

"I love your beautiful mind",

"I love your dreams",

"I love your confidence",

"I love your caring heart",

"I love your honesty",

"I love your loyalty",

"I love your laugh",

"I love your voice",

"I love your energy",

"I love your little habits",

"I love how you cheer me up",

"I love our conversations",

"I love every memory we create",

"I love how comfortable I feel with you",

"I love your effort",

"I love your love",

"I love your presence",

"I love your creativity",

"I love your smile when you are happy",

"I love your cute moments",

"I love your personality",

"I love your kindness to others",

"I love your encouragement",

"I love your respect",

"I love your trust",

"I love your funny side",

"I love your sweet side",

"I love your patience with me",

"I love your imagination",

"I love your dreams",

"I love your goals",

"I love your ambition",

"I love your little surprises",

"I love your thoughtfulness",

"I love your caring nature",

"I love your warmth",

"I love how you make ordinary days special",

"I love the memories we share",

"I love your confidence",

"I love your courage",

"I love your strength",

"I love your gentle heart",

"I love your friendship",

"I love your advice",

"I love your support",

"I love your happiness",

"I love your excitement",

"I love your passion",

"I love your dedication",

"I love your kindness",

"I love your humor",

"I love your uniqueness",

"I love the way you see things",

"I love your imagination",

"I love your dreams for the future",

"I love your determination",

"I love your little surprises",

"I love your effort",

"I love your care",

"I love your heart",

"I love your smile",

"I love your laugh",

"I love your memories",

"I love your personality",

"I love your kindness",

"I love your love",

"I love the way you make me feel",

"I love being able to be myself with you",

"I love every moment with you",

"I love every conversation",

"I love every laugh",

"I love every memory",

"I love every smile",

"I love every adventure",

"I love our story",

"I love what we have",

"I love you because you are you ❤️"

];


let container=document.getElementById("balloons");


reasons.forEach((reason,index)=>{


let balloon=document.createElement("div");


balloon.className="balloon";


balloon.innerHTML=index +1;


balloon.style.left=Math.random()*90+"%";

balloon.style.top=Math.random()*80+"%";


balloon.onclick=function(){


balloon.style.display="none";


document.getElementById("reasonBox").innerHTML=

reason;


};


container.appendChild(balloon);


});

function playMusic(event){

event.stopPropagation();


let music = document.getElementById("bgMusic");


music.currentTime = 36;


music.play();

}