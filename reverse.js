const input = document.getElementById('inputtext');
const timerDisplay = document.getElementById('timer');
const btn = document.getElementById('btn');

let countdown;
let isRunning = false;
let totalSeconds = 0;

btn.addEventListener('click', () => {
    if (!isRunning) {
        // --- START LOGIC ---
        let timeInMinutes = parseInt(input.value);

        if (isNaN(timeInMinutes) || timeInMinutes <= 0) {
            alert("Please enter a valid number");
            return;
        }

        totalSeconds = timeInMinutes * 60;
        isRunning = true;
        btn.innerText = "Stop";
        btn.style.background = "orange"; 

        countdown = setInterval(() => {
            if (totalSeconds <= 0) {
                clearInterval(countdown);
                resetTimer();
                alert("Time's Up!");
            } else {
                totalSeconds--;
                updateDisplay();
            }
        }, 1000);

    } else {
        resetTimer();
    }
});

function updateDisplay() {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    timerDisplay.innerHTML = 
        `${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

function resetTimer() {
    clearInterval(countdown);
    isRunning = false;
    totalSeconds = 0;
    timerDisplay.innerHTML = "00:00";
    input.value = "";
    btn.innerText = "Start";
    btn.style.background = "crimson"; 
}