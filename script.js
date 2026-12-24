const clockEl = document.getElementById('clock');

function updateclock() {
    const now = new Date();
    clockEl.textContent = now.toLocaleTimeString([], {
        hour: 'numeric',
        minute: '2-digit'
    });
}

updateclock();
setInterval(updateclock, 1000);