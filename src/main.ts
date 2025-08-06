const clockElement = document.getElementById('clock');

function updateClock() {
    if (clockElement) {
        clockElement.textContent = new Date().toLocaleTimeString();
    }
}

setInterval(updateClock, 1000);
updateClock(); // initial call to display clock immediately
