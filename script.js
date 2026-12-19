function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString([], {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });
    document.getElementById('tray-clock').textContent = timeString;
}

updateClock();
setInterval(updateClock, 1000);

const desktopEl = document.querySelector('.desktop');
const welcomeWin = document.getElementById('welcome-window');
const whatsNewBtn = document.getElementById('btn-whats-new');

function centerWindow(win) {
    const x = Math.max(0, Math.round((desktopEl.clientWidth - win.offsetWidth) / 2));
    const y = Math.max(0, Math.round((desktopEl.clientHeight - win.offsetHeight) / 2));
    win.style.left = x + 'px';
    win.style.top = y + 'px';
}
// centerWindow(welcomeWin);
// donot reenable ts unless youre a perfectionist

function makeDraggable(win) { //this took like a bajillion minutes oh my god and ITS STILL BUGGY SEMOHOW BRO. 
    const handle = win.querySelector('[data-drag-handle]');
    let startX = 0, startY = 0, origLeft = 0, origTop = 0, scale = 1, dragging = false;

    handle.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button')) return;
        dragging = true;
        scale = desktopEl.getBoundingClientRect().width / desktopEl.offsetWidth || 1;
        startX = e.clientX;
        startY = e.clientY;
        origLeft = win.offsetLeft;
        origTop = win.offsetTop;
        handle.setPointerCapture(e.pointerId);
    });

    handle.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dx = (e.clientX - startX) / scale;
        const dy = (e.clientY - startY) / scale;
        const maxLeft = Math.max(0, desktopEl.clientWidth - win.offsetWidth);
        const maxTop = Math.max(0, desktopEl.clientHeight - 24);
        const nextLeft = Math.min(Math.max(0, origLeft + dx), maxLeft);
        const nextTop = Math.min(Math.max(0, origTop + dy), maxTop);

        win.style.left = Math.round(nextLeft) + 'px';
        win.style.top = Math.round(nextTop) + 'px';
    });

    handle.addEventListener('pointerup', () => {
        dragging = false;
    });
}

// thank you google overview for teaching me
makeDraggable(welcomeWin);
function closeWelcome() {
    welcomeWin.classList.add('is-hidden');
}
welcomeWin.querySelectorAll('[data-close-welcome]').forEach((btn) => {
    btn.addEventListener('click', closeWelcome);
});

// do this later
function triggerWhatsNew() {
    whatsNewBtn.classList.add('is-pressed');
    setTimeout(() => whatsNewBtn.classList.remove('is-pressed'), 120);
    window.dispatchEvent(new CustomEvent('win95:whats-new'));


    console.log("whats new triggered");
}
whatsNewBtn.addEventListener('click', triggerWhatsNew);

document.addEventListener('keydown', (e) => {
    if (welcomeWin.classList.contains('is-hidden')) return;
    if (e.target.matches('input, textarea')) return;

    if (e.key.toLowerCase() === 'n') {
        e.preventDefault();
        triggerWhatsNew();
    } else if (e.key === 'Escape') {
        closeWelcome();
    }
});

const JSONBIN_ID = '6b25fa081b791d55a1fe3304'; //read-only key. haha paxton what can you do now?
const statuus = document.getElementById('tray-status');

async function updatestatus() {
    try {
        const res = await fetch(`https://api.jsonbin.io/v3/b/${JSONBIN_ID}/latest`);
        if (!res.ok) throw new Error('it couldnt load :(( try again idk?');
        
        const data = await res.json();
        const statustext = data.record?.status ?? data.status //formattin g is absolute ahh
        statuus.textContent = statustext || 'ONLINE';
    } catch (err) {
        statuus.textContent = 'offline or error';
        console.error(err);
    }
}

updatestatus();
