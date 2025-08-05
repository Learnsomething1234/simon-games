let usese = [];
let seq = [];
let level = 0;
let btns = document.querySelectorAll(".btn");
let h2 = document.querySelector("h2");
let started = false;
let col = ["red", "green", "purple", "yellow"];
let h = 0;
document.addEventListener("keypress", () => {
    if (started == false) {
        h2.innerText = "game is started";
        started = true;
        console.log("game started");
        levelU();
    }
});

function levelU() {
    usese = [];
    level++;
    if (h < level) {
        h = level;
    }
    h2.innerHTML = `level is ${level}`;
    randIdx = Math.floor(Math.random() * 3);
    randColor = col[randIdx];
    randBtn = document.querySelector(`.${randColor}`);
    console.log(randBtn);
    seq.push(randColor);
    console.log(seq);
    btnFlash(randBtn);

}

function btnFlash(btn) {
    btn.classList.add("flash");
    setTimeout(() => {
        btn.classList.remove("flash");
    }, 250);
}
for (let btn of btns) {
    btn.addEventListener("click", pres);
}

function pres() {
    let btn = this;
    userFlash(btn);
    let userColor = btn.getAttribute("id");
    usese.push(userColor);
    console.log(usese);
    console.log(usese.length - 1);
    checkAns(usese.length - 1);

}

function userFlash(btn) {
    btn.classList.add("flash1");
    setTimeout(() => {
        btn.classList.remove("flash1");
    }, 250);
}

function checkAns(idx) {
    if (seq[idx] == usese[idx]) {
        console.log(usese[idx]);
        if (seq.length == usese.length) {
            levelU();
        }
    } else {
        h2.innerHTML = `game is over enter any key and you score is ${level}  and best score is ${h}`;
        reset1();
    }
}

function reset1() {
    level = 0;
    usese = [];
    seq = [];
    started = false;
}