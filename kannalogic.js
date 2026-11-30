// Loading Screen
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loading-screen');
    const blocks = document.querySelectorAll('.loading-blocks span');
    let currentBlock = 0;
    const loadInterval = setInterval(() => {
        if (currentBlock < blocks.length) {
            blocks[currentBlock].classList.add('filled');
            currentBlock++;
        } else {
            clearInterval(loadInterval);
            setTimeout(() => {
                loadingScreen.classList.add('fade-out');
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                }, 600);
            }, 300);
        }
    }, 150);
});

// SWITCHER AGAIN and Focus swithcer
const settingsTitle = document.getElementById('settings-title');
const settingsSwitchBtn = document.getElementById('settings-switch-btn');
const tabCustom = document.getElementById('tab-custom');
const tabTimer = document.getElementById('tab-timer');
settingsSwitchBtn.addEventListener('click', () => {
    const isCustomShowing = !tabCustom.classList.contains('hidden');
    if (isCustomShowing) {
        tabCustom.classList.add('hidden');
        tabTimer.classList.remove('hidden');
        settingsTitle.textContent = 'timer duration';
        settingsSwitchBtn.textContent = 'Customize ⇄';
    } else {
        tabTimer.classList.add('hidden');
        tabCustom.classList.remove('hidden');
        settingsTitle.textContent = 'customization';
        settingsSwitchBtn.textContent = 'Timer ⇄';
    }
});



// TIMECLOCK BASED ON UTC
const currentTimeEl = document.getElementById('currenttime');
function updateCurrentTime() { 
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    currentTimeEl.textContent = `${hours}:${minutes}:${seconds}`;
}
updateCurrentTime();
setInterval(updateCurrentTime, 1000);

// WALLPAPER DIM & BLUR
const bgLayer = document.getElementById('bg-layer');
const blurSlider = document.getElementById('blur-slider');
const dimSlider = document.getElementById('dim-slider');
let currentBlur = 0;
let currentBrightness = 100;
function updateWallpaperFilter() {
    bgLayer.style.filter = `blur(${currentBlur}px) brightness(${currentBrightness}%)`;
}
blurSlider.addEventListener('input', (event) => {
    currentBlur = blurSlider.value;
    updateWallpaperFilter();
});
dimSlider.addEventListener('input', (event) => {
    currentBrightness = 100 - dimSlider.value;
    updateWallpaperFilter();
});

// FILE READER IMAGE
const wallpaperFileInput = document.getElementById('wallpaper-file');
wallpaperFileInput.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            bgLayer.style.backgroundImage = `url(${e.target.result})`;
        };
        reader.readAsDataURL(file);                                         
    }
});

// sound fx
let customAudio = null;
const soundFileInput = document.getElementById('sound-file');
const testSoundBtn = document.getElementById('test-sound-btn');
const soundFileName = document.getElementById('sound-filename');

function playDefaultChime() {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const notes = [587.33, 880];
        
        notes.forEach((freq, index) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            
            osc.type = 'sine';
            osc.frequency.value = freq;
            
            const startTime = audioCtx.currentTime + (index * 0.18);
            gain.gain.setValueAtTime(0.25, startTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.55);
            
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            
            osc.start(startTime);
            osc.stop(startTime + 0.55);
        });
    } catch (e) {
        console.log('AudioContext error:', e);
    }
}

function playAlarmSound() {
    if (customAudio) {
        customAudio.currentTime = 0;
        customAudio.play().catch(e => console.log('Audio error:', e));
    } else {
        playDefaultChime();
    }
}

function stopAlarmAudio() {
    if (customAudio) {
        customAudio.pause();
        customAudio.currentTime = 0;
    }
    testSoundBtn.textContent = '▶ Test';
    testSoundBtn.style.backgroundColor = '#5a58bb';
}

function toggleTestSound() {
    if (customAudio && !customAudio.paused) {
        stopAlarmAudio();
        return;
    }

    playAlarmSound();

    if (customAudio) {
        testSoundBtn.textContent = '⏹ Stop';
        testSoundBtn.style.backgroundColor = '#d32f2f';
        customAudio.onended = () => {
            stopAlarmAudio();
        };
    } else {
        testSoundBtn.textContent = 'Playing';
        setTimeout(() => {
            testSoundBtn.textContent = '▶ Test';
        }, 1000);
    }
}
soundFileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            customAudio = new Audio(event.target.result);
            soundFileName.textContent = `${file.name}`;
        };
        reader.readAsDataURL(file);
    }
});

testSoundBtn.addEventListener('click', toggleTestSound);

// windows switch and whatever accent color
const timerView = document.getElementById('timer-view');
const taskView = document.getElementById('task-view');
const settingsView = document.getElementById('settings-view');
const settingsBtn = document.getElementById('settings-btn');
const taskToggleBtn = document.getElementById('task-toggle');
function showView(viewName) {
    timerView.classList.add('hidden');
    taskView.classList.add('hidden');
    settingsView.classList.add('hidden');
    if (viewName === 'settings') {
        settingsView.classList.remove('hidden');
    } else if (viewName === 'tasks') {
        taskView.classList.remove('hidden');
        taskToggleBtn.textContent = 'Timer';
    } else {
        timerView.classList.remove('hidden');
        taskToggleBtn.textContent = 'Tasks';
    }
}
settingsBtn.addEventListener('click', () => {
    if (!settingsView.classList.contains('hidden')) {
        showView('timer');
    } else {
        showView('settings');
    }
});
taskToggleBtn.addEventListener('click', () => {
    if (!taskView.classList.contains('hidden')) {
        showView('timer');
    } else {
        showView('tasks');
    }
});

// Timer SET
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const startBtn = document.getElementById('start-btn');
const focusBadge = document.querySelector('.focus-kanna')
const resetBtn = document.getElementById('reset-btn')
const focusMinInput = document.getElementById('focus-min-input');
const breakMinInput = document.getElementById('break-min-input');
const saveTimeBtn = document.getElementById('save-time-btn');

let timerInterval = null;
let isRunning = false;
let currentMode= 'focus';
let totalSeconds = 25 * 60;

function updateTimerDisplay() {
    const hrs = Math.floor(totalSeconds /3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    hoursEl.textContent = 
    String(hrs).padStart(2, '0');
    minutesEl.textContent =
    String(mins).padStart(2, '0');
    secondsEl.textContent =
    String(secs).padStart(2, '0');
}
updateTimerDisplay();

function switchMode() {
    clearInterval(timerInterval);
    isRunning = false;
    startBtn.textContent = 'Start';

    if (currentMode === 'focus') {
        currentMode = 'break';
        focusBadge.textContent = '● BREAK';
        focusBadge.style.backgroundColor = '#2e7d32';
        totalSeconds = (parseInt(breakMinInput.value) || 5) * 60;
    } else {
        currentMode = 'focus';
        focusBadge.textContent = '● FOCUS';
        focusBadge.style.backgroundColor = '#7600bc';
        totalSeconds = (parseInt(focusMinInput.value) || 25) * 60;
    }
    updateTimerDisplay();
}

focusBadge.addEventListener('click', switchMode);

startBtn.addEventListener('click', () => {
    stopAlarmAudio();
    if (!isRunning) {
        isRunning = true;
        startBtn.textContent = 'Pause';
        timerInterval = setInterval(() => {
            if (totalSeconds > 0) {
                totalSeconds--;
                updateTimerDisplay();
            } else {
                playAlarmSound();
                switchMode();
            }
        }, 1000);
    } else {
        clearInterval(timerInterval);
        isRunning = false;
        startBtn.textContent = 'Start';
    }
});
resetBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    isRunning = false;
    startBtn.textContent = 'start';
    
    if (currentMode === 'focus') {
        const customFocus = parseInt(focusMinInput.value) || 25;
        totalSeconds = customFocus * 60;
    } else {
        const customBreak = parseInt(breakMinInput.value) || 5;
        totalSeconds = customBreak * 60;
    }
    updateTimerDisplay();
});
saveTimeBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    isRunning = false;
    startBtn.textContent = 'Start';
    currentMode = 'focus';
    focusBadge.textContent = '● FOCUS';
    focusBadge.style.backgroundColor = '#7600bc';
    const customFocus = parseInt(focusMinInput.value) || 25;
    totalSeconds = customFocus * 60;
    updateTimerDisplay();
    showView('timer');
});

// Rolling view + task function + etc
const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');
const currentTaskDisplay = document.getElementById('current-task-display');
const prevTaskBtn = document.getElementById('prev-task-btn');
const nextTaskBtn = document.getElementById('next-task-btn');
let tasks = [];
let currentTaskIndex = 0;

function updateRollerDisplay() {
    if (tasks.length === 0) {
        currentTaskDisplay.textContent = 'No recent task';
    } else {
        currentTaskDisplay.textContent = tasks[currentTaskIndex];
    }
}
function addNewTask() {
    const text = taskInput.value.trim();
    if (!text) return;
    tasks.push(text);
    taskInput.value = '';
    const li = document.createElement('li');
    li.innerHTML = `
        <span>${text}</span>
        <button class="task-del">✕</button>
    `;
    li.querySelector('.task-del').addEventListener('click', () => {
        const index = tasks.indexOf(text);
        if (index > -1) {
            tasks.splice(index, 1);
        }
        li.remove();
        if (currentTaskIndex >= tasks.length) {
            currentTaskIndex = Math.max(0, tasks.length - 1);
        }
        updateRollerDisplay();
    });
    taskList.appendChild(li);
    updateRollerDisplay();
}
addTaskBtn.addEventListener('click', addNewTask);
taskInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        addNewTask();
    }
});
prevTaskBtn.addEventListener('click', () => {
    if (tasks.length === 0) return;
    currentTaskIndex = (currentTaskIndex - 1 + tasks.length) % tasks.length;
    updateRollerDisplay();
});
nextTaskBtn.addEventListener('click', () => {
    if (tasks.length === 0) return;
    currentTaskIndex = (currentTaskIndex + 1) % tasks.length;
    updateRollerDisplay();
});

//Color swatches
const swatches = document.querySelectorAll('.swatch');
swatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
    swatches.forEach(s => s.classList.remove('active'));
    swatch.classList.add('active');
    const color = swatch.getAttribute('data-color');
    document.querySelectorAll('.feature-bar-kannaw button').forEach(btn => {
        btn.style.backgroundColor = color;
    });
});
});

// KANNA TOGGLE <3
const kannaToggleBtn = document.getElementById('kanna-toggle');
const kannaCharacter = document.querySelector('.character');
const kannaContainer = document.querySelector('.kanna-container');

kannaToggleBtn.addEventListener('click', () => {
    kannaContainer.classList.toggle('no-kanna');

    if (kannaContainer.classList.contains('no-kanna')) {
        kannaToggleBtn.textContent = 'kanna hide :';
    } else {
        kannaToggleBtn.textContent = 'kanna show :3';
    }
});