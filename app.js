const colors = ["red", "yellow", "green", "blue"];
const instruction = document.querySelector(".instruction");
const buttons = document.querySelectorAll("button");
const score = document.querySelector(".score");

let gameSeq = [];
let userSeq = [];
let level = 0;
let highestScore = 0;

let gameStarted = false;

document.addEventListener("keypress", startGame);

function startGame() {
    if (gameStarted == false) {
        gameStarted = true;
        instruction.innerText = "Game Started";
        levelUp();
    }
}

function levelUp() {
    userSeq = [];
    level++;
    instruction.innerText = `Level ${level}`;
    let randomIndex = Math.floor(Math.random() * colors.length);
    let randomColor = colors[randomIndex];
    gameSeq.push(randomColor);
    let randomBtn = document.querySelector(`.${randomColor}`);

    btnFlash(randomBtn);
}

function btnFlash(button) {
    button.classList.add("flash");
    setTimeout(() => {
        button.classList.remove("flash");
    }, 250);
}

function userFlash(button) {
    button.classList.add("userFlash");
    setTimeout(() => {
        button.classList.remove("userFlash");
    }, 150);
}

for (btn of buttons) {
    btn.addEventListener("click", btnPress);
}

function btnPress() {
    let btn = this; 
    let userColor = btn.classList[0];
    userSeq.push(userColor);
    userFlash(btn);
    checkAnswer(userSeq.length-1);
}

function checkAnswer(index) {
    if (userSeq[index] === gameSeq[index]) {
        if (userSeq.length === gameSeq.length) {
            setTimeout(() => {
                levelUp();
            }, 700);
        }
    }
    else {
        gameOver();
    }
}

function gameOver() {
    instruction.innerHTML = `Game Over!<br>Your Score : <b>${level}</b><br>Press any key to restart`;
    document.querySelector("body").style.background = "red";
    setTimeout(function() {
        document.querySelector("body").style.background = "linear-gradient(135deg, rgb(238, 242, 255), rgb(215, 227, 252), rgb(182, 204, 254))";
    }, 1000);

    if (level > highestScore) {
        highestScore = level;
        score.innerText = highestScore;
    }

    resetGame();
}


function resetGame() {
    gameStarted = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}