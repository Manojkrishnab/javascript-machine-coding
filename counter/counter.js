let countEl = document.getElementById("count");
let startEl = document.getElementById("startBtn");
let stopEl = document.getElementById("stopBtn");
let resetEl = document.getElementById("resetBtn");

let count = 0;
countEl.textContent = count;

let timerId = null;
startEl.addEventListener("click", () => {
    if (timerId === null) {
        timerId = setInterval(() => {
            count += 1;
            countEl.textContent = count;
        }, 1000);
    }
})

stopEl.addEventListener("click", () => {
    if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
    }
})

resetEl.addEventListener("click", () => {
    clearInterval(timerId);
    timerId = null;
    count = 0;
    countEl.textContent = count;
})