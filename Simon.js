
let gameSeq=[];
let userSeq=[];

//chosing random btn colors:
let btns = ["yellow" , "green", "blue", "red"];

let started=false; //game not started
let level = 0;
let h3 = document.querySelector("h3");

//when keyboard key is pressed
document.addEventListener("keypress", function () {
    if(started == false){
        console.log("game is started");
        started = true;
        //as game starts, levelup
        
        levelUp();
    }
});

function btnFlash(btn){
    btn.classList.add("flash"); //create class flash
    setTimeout(function (){
        btn.classList.remove("flash");
    }, 200);
}

function userFlash(btn){
    btn.classList.add("userFlash"); //create class flash
    setTimeout(function (){
        btn.classList.remove("userFlash");
    }, 200);
}

function levelUp(){
    userSeq = [];
    level++;
    h3.innerText = `Level ${level}`;

    //random btn choose
    let randomIdx = Math.floor(Math.random() * 4);
    let randomCol = btns[randomIdx];
    
    gameSeq.push(randomCol);
    console.log("Game seq ");
    console.log(gameSeq);
    let randbtn = document.querySelector(`.${randomCol}`);
    btnFlash(randbtn);
}

function checkAns(idx){
    
    //keep on checking if the last elem of both the arrays are same
 
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp, 500);
        }
        console.log("same value ");
    } else{
        h3.innerHTML = `BRUH [GAME OVER]<br> SCORE: ${level} <br>Press any key to start`;
        //h3.innerHTML = `SCORE: ${level} Press any key to start;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function (){
            document.querySelector("body").style.backgroundColor = "white";
        },150);
        gameSeq = [];
        userSeq = [];
        level = 0;
        started = false;
    }
    

}

function btnPress() {
    //which button was pressed-> this
    //flash the button which user presses
   
    console.log(this);
    let btn = this;
    userFlash(btn);


    let userCol = btn.getAttribute("id");

    userSeq.push(userCol);
    console.log("User Seq");
    console.log(userSeq);
    checkAns(userSeq.length-1);

    
    
}


let allBtns = document.querySelectorAll(".btn");
for (b of allBtns){
    b.addEventListener("click" , btnPress);
}











