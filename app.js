let gameSeq = [];
let userSeq = [];

let btns = ["red", "yellow", "green", "purple"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");
let h3 = document.querySelector("h3");

document.addEventListener("keypress", function() {
    if (started == false) {
        console.log("game is started");
        started = true;

        levelUp();
    }
});

function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250)
};

function userFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 250)
};

function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `level ${level}`;

    let randInx = Math.floor(Math.random() * 4);
    let randColor = btns[randInx];
    let randBtn = document.querySelector(`.${randColor}`);
    gameFlash(randBtn);
    // console.log(randInx);
    // console.log(randColor);
    // console.log(randBtn)
    gameSeq.push(randColor);
    console.log(gameSeq);
};

let highScore = 0;

function checkAns(idx) {
    if(userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length == gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        if(level > highScore) {
            highScore = level;
        }
        h2.innerHTML = `Game Over! Your score was <b>${level}</b> <br> Press any key to start`;
        h3.innerText = `Highest score: ${highScore}`;

        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function() {
            document.querySelector("body").style.backgroundColor = "white";
        }, 150);
        reset();
    }
}


// function checkAns(idx) {
//     if(userSeq[idx] === gameSeq[idx]) {
//         if (userSeq.length == gameSeq.length) {
//             setTimeout(levelUp, 1000);
//         }
//     } else {
//         h2.innerHTML = `Game Over! Your score was <b>${level}</b> <br> Press any key to start`;
//         // h3.innerText = `Highest score ${level}`;
//         let i = 0;
//         if(i<=level){
//             h3.innerText = `Highest score ${level}`;
//         } else {
//             h3.innerText = `Highest score ${i}`;
//         }
//         document.querySelector("body").style.backgroundColor = "red";
//         setTimeout(function() {
//             document.querySelector("body").style.backgroundColor = "white";
//         }, 150);
//         reset();
//     }
// };

function btnPress() {
    let btn = this;
    userFlash(btn);

    userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length-1);
};

let allBtns =document.querySelectorAll(".btn");
for (btn of allBtns) {
    btn.addEventListener("click", btnPress);
};
function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}