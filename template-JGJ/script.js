/* ===========================
UTILIDADES
=========================== */

function formatTime(ms){

const hours = Math.floor(ms / 3600000)
const minutes = Math.floor((ms % 3600000) / 60000)
const seconds = Math.floor((ms % 60000) / 1000)
const milliseconds = Math.floor(ms % 1000)

return (
String(hours).padStart(2,"0") + ":" +
String(minutes).padStart(2,"0") + ":" +
String(seconds).padStart(2,"0") + "." +
String(milliseconds).padStart(3,"0")
)

}

function formatCountdown(seconds){

const m = Math.floor(seconds / 60)
const s = seconds % 60

return (
String(m).padStart(2,"0") + ":" +
String(s).padStart(2,"0")
)

}


/* ===========================
STOPWATCH
=========================== */

let stopwatchRunning = false
let stopwatchStart = 0
let elapsed = 0
let animationFrame

const display = document.getElementById("stopwatchDisplay")
const lapsContainer = document.getElementById("lapsContainer")

function updateStopwatch(){

const now = performance.now()

elapsed = now - stopwatchStart

display.textContent = formatTime(elapsed)

animationFrame = requestAnimationFrame(updateStopwatch)

}

function startStopwatch(){

if(stopwatchRunning) return

stopwatchRunning = true

stopwatchStart = performance.now() - elapsed

display.classList.add("running")

updateStopwatch()

}

function pauseStopwatch(){

stopwatchRunning = false

cancelAnimationFrame(animationFrame)

display.classList.remove("running")

}

function resetStopwatch(){

pauseStopwatch()

elapsed = 0

display.textContent = "00:00:00.000"

lapsContainer.innerHTML = ""

lapCount = 1

}


/* ===========================
LAP TIMES
=========================== */

let lapCount = 1

function addLap(){

if(!stopwatchRunning) return

const lap = document.createElement("div")

lap.className = "lap"

lap.innerHTML = `
<span>Lap ${lapCount}</span>
<span>${formatTime(elapsed)}</span>
`

lapsContainer.prepend(lap)

lapCount++

}


/* ===========================
TIMER
=========================== */

let timerInterval = null
let remainingSeconds = 0

const timerDisplay = document.getElementById("timerDisplay")

function startTimer(){

if(timerInterval) return

if(remainingSeconds === 0){

const min = parseInt(document.getElementById("minutesInput").value) || 0
const sec = parseInt(document.getElementById("secondsInput").value) || 0

remainingSeconds = min * 60 + sec

}

if(remainingSeconds <= 0) return

timerDisplay.textContent = formatCountdown(remainingSeconds)

timerInterval = setInterval(()=>{

remainingSeconds--

timerDisplay.textContent = formatCountdown(remainingSeconds)

if(remainingSeconds <= 0){

clearInterval(timerInterval)
timerInterval = null

startAlarm()

}

},1000)

}

function pauseTimer(){

clearInterval(timerInterval)
timerInterval = null

}

function resetTimer(){

pauseTimer()

remainingSeconds = 0

timerDisplay.textContent = "00:00"

stopAlarm()

}


/* ===========================
SONIDO ALARMA
=========================== */

let alarmInterval = null
const stopSoundBtn = document.getElementById("stopSoundBtn")

function playBeep(){

const audioCtx = new (window.AudioContext || window.webkitAudioContext)()

const oscillator = audioCtx.createOscillator()
const gain = audioCtx.createGain()

oscillator.type = "sine"
oscillator.frequency.value = 880

oscillator.connect(gain)
gain.connect(audioCtx.destination)

oscillator.start()

setTimeout(()=>{
oscillator.stop()
audioCtx.close()
},200)

}

function startAlarm(){

stopSoundBtn.style.display = "block"

alarmInterval = setInterval(()=>{
playBeep()
},800)

}

function stopAlarm(){

clearInterval(alarmInterval)
alarmInterval = null

stopSoundBtn.style.display = "none"

}


/* ===========================
EVENT LISTENERS
=========================== */

document.getElementById("startStopwatch")
.addEventListener("click",startStopwatch)

document.getElementById("pauseStopwatch")
.addEventListener("click",pauseStopwatch)

document.getElementById("resetStopwatch")
.addEventListener("click",resetStopwatch)

document.getElementById("lapBtn")
.addEventListener("click",addLap)


document.getElementById("startTimer")
.addEventListener("click",startTimer)

document.getElementById("pauseTimer")
.addEventListener("click",pauseTimer)

document.getElementById("resetTimer")
.addEventListener("click",resetTimer)

stopSoundBtn.addEventListener("click",stopAlarm)