
let hours = 0, minutes = 0, seconds = 0;
let timerId = null;
let timeEl = document.getElementById("time");

function updateTime() {
    let hour = String(hours).padStart(2, "0");
    let mins = String(minutes).padStart(2, "0");
    let sec = String(seconds).padStart(2, "0");

    timeEl.textContent = `${hour} : ${mins} : ${sec}`;
}
updateTime();

function start() {
    if (timerId===null) {
        timerId = setInterval(() => {
            seconds++;

            if (seconds === 60) {
                seconds = 0;
                minutes++;
            }

            if (minutes === 60) {
                minutes = 0;
                hours++;
            }

            updateTime();

        }, 1000);
    }
}

function stop() {
    if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
    }
}

function reset(){
    clearInterval(timerId);
    timerId = null;
    hours = minutes = seconds = 0;
    updateTime();
}