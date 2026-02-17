let userSeq=[];
let gameSeq=[];
let btns=['o','t','th','f'];
let level=0;
let started=false;
let h3=document.querySelector('h3');
let h2=document.querySelector('h2');
highScore=0;

  document.addEventListener("keydown",function () {
    if(started==false) {
        console.log("started"); 
        started=true;
        afterStart();
    } }
)

function btnflash(btn) {
 btn.classList.add("flash");
   setTimeout(() => {
    btn.classList.remove("flash");
   },220);
}




function afterStart() {
    userSeq=[];
    level++;
    h3.innerText=`level ${level}`
  
    let ranIdx=Math.floor(Math.random() * 4);
   let ranBox=btns[ranIdx];
   gameSeq.push(ranBox);
   console.log(gameSeq);
   let ranbtn=document.querySelector(`.${ranBox}`)
   btnflash(ranbtn);
}
 
function userFlash(btn) {
    try {
         btn.classList.add("userflash");
    setTimeout(() => {
        btn.classList.remove("userflash")
    },220)
    } catch (error) {
        console.log(e);
    }
   
}

function check(idx) {
   
    if(gameSeq[idx]==userSeq[idx]) {
        if(gameSeq.length==userSeq.length) {
            setTimeout(afterStart,1000);
            
        }

    } else {
        h3.innerText=`Game Over.Your score was ${level} .  Press any key to start`
        if(level>highScore) {
 highScore=level;
        } 
        h2.innerText=`highest Score:${highScore}`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(() => {document.querySelector("body").style.backgroundColor="white"},220);
        reset();
    }
}
 


function btnpress(event) {
         btn=event.target;
   userFlash(btn);
  
   
   userColor=btn.getAttribute("id");
   userSeq.push(userColor);
   check(userSeq.length-1);
}

let butt=document.querySelectorAll(".btn");
for(let btn of butt) {
    btn.addEventListener("click",btnpress);
}

function reset()  {
     gameSeq=[]
    userSeq=[];
    level=0;
    started=false;
   
}

