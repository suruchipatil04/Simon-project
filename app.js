let gameSeq = [];
let userSeq = [];

let started = false;
let level = 0;
let highestScore = 0;

let btns = ["yellow", "red", "green", "blue"];

let h2 = document.querySelector("h2");
let body = document.querySelector("body")
let allBtn = document.querySelectorAll(".btn")

// this eventListener add for the start the game
// Step 1:
document.addEventListener("keypress", function () {
    if (started == false) {
        // This will be used for the check game is stared at once or not
        console.log("Game is Started at once")
        started = true;
        levelup();
    }
})

// Step 2:

function GameflashButton(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250)
}
function UserflashButton(btn) {
    btn.classList.add("UserFlash");
    setTimeout(function () {
        btn.classList.remove("UserFlash");
    }, 250)
}

function levelup() {
    userSeq = [];
    level++;
    h2.innerText = `Level is ${level}`;
    let randInd = Math.floor(Math.random() * 4);
    console.log(randInd)
    let randColor = btns[randInd];
    let randbtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor)
    console.log(gameSeq)
    GameflashButton(randbtn);
}

// Step 3:

function checkAns(idx) {

    if (userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length == gameSeq.length) {
            setTimeout(levelup, 1000)
        }
    }
    else {
        // update high score if current level is greater
        if (level > highestScore) {
            highestScore = level;
        }

        h2.innerHTML = `Game Over! Your score was ${level} <br> High Score: ${highestScore} <br> Press any key to restart.`;

        body.style.backgroundColor = "red";
        setTimeout(function () {
            body.style.backgroundColor = "white";
        }, 250);

        reset();
    
    }
}
function btnPress() {
    let btn = this;
    UserflashButton(btn);
    userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length - 1);
}

for (btn of allBtn) {
    btn.addEventListener("click", btnPress)
}

function reset() {
    started = false;
    userSeq = [];
    gameSeq = [];
    level = 0;
}