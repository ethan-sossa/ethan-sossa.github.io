const clockEl = document.getElementById('clock');

function updateclock() {
    const now = new Date();
    clockEl.textContent = now.toLocaleTimeString([], {hour: 'numeric', minute: '2-digit', hour12: true});
}

updateclock();
setInterval(updateclock, 1000);