let startTime;
let elapsedTime = 0;
let timerInterval;

function timeToString(time) {
    let diffInHrs = time / 3600000;
    let hh = Math.floor(diffInHrs);

    let diffInMin = (diffInHrs - hh) * 60;
    let mm = Math.floor(diffInMin);

    let diffInSec = (diffInMin - mm) * 60;
    let ss = Math.floor(diffInSec);

    let diffInMs = (diffInSec - ss) * 100;
    let ms = Math.floor(diffInMs);

    let formattedMM = mm.toString().padStart(2, "0");
    let formattedSS = ss.toString().padStart(2, "0");
    let formattedMS = ms.toString().padStart(2, "0");

    return `${formattedMM}:${formattedSS}:${formattedMS}`;
}

function print(txt) {
    let parts = txt.split(':');
    document.getElementById("minutes").innerHTML = parts[0];
    document.getElementById("seconds").innerHTML = parts[1];
    document.getElementById("milliseconds").innerHTML = parts[2];
}

function start() {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(function printTime() {
        elapsedTime = Date.now() - startTime;
        print(timeToString(elapsedTime));
    }, 10);
    showButton("PAUSE");
}

function pause() {
    clearInterval(timerInterval);
    showButton("START");
}

function reset() {
    clearInterval(timerInterval);
    print("00:00:00");
    elapsedTime = 0;
    document.getElementById("lapsList").innerHTML = "";
    showButton("START");
}

function lap() {
    let lapTime = timeToString(elapsedTime);
    let li = document.createElement("li");
    li.innerHTML = `<span>Lap ${document.getElementById("lapsList").children.length + 1}</span> <span>${lapTime}</span>`;
    document.getElementById("lapsList").prepend(li);
}

// Utility to toggle button visibility (Optional but looks professional)
function showButton(buttonKey) {
    const startBtn = document.getElementById("startBtn");
    const pauseBtn = document.getElementById("pauseBtn");
    
    if (buttonKey === "PAUSE") {
        startBtn.style.display = "none";
        pauseBtn.style.display = "inline-block";
    } else {
        startBtn.style.display = "inline-block";
        pauseBtn.style.display = "none";
    }
}

// Initialize button state
showButton("START");