for(let i=0;i<90;i++){
    let snow=document.createElement("div");
    snow.className="snow";
    snow.innerHTML="❄";
    snow.style.left=Math.random()*100+"vw";
    snow.style.fontSize=(Math.random()*10+10)+"px";
    snow.style.animationDuration=(Math.random()*3+3)+"s";
    document.body.appendChild(snow);
}

/* Wishes text */
const wishes =
"Merry Christmas Sakshi G 🎄✨\n\n" +
"May your life be filled with happiness,\n" +
"peace, good health, and success.\n\n" +
"May every dream you hold come true\n" +
"and your smile shine brighter than\n" +
"this beautiful Christmas night 🌙❄️\n\n" +
"Wishing you endless joy and blessings ❤️";

let i = 0;

/* Typing animation */
function typeMessage(){
    if(i < wishes.length){
        document.getElementById("message").innerHTML +=
            wishes.charAt(i)==="\n" ? "<br>" : wishes.charAt(i);
        i++;
        setTimeout(typeMessage, 40);
    }
}

/* Button click action */
function startCelebration(){
    const music = document.getElementById("music");
    music.currentTime = 0;
    music.play();              // 🎵 plays YOUR song
    document.getElementById("box").style.display="block";
    document.getElementById("message").innerHTML="";
    i = 0;
    typeMessage();             // ✨ typing wishes
}