let mediaRecorder;
let recordedChunks = [];
let timerInterval;
let seconds = 0;

const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const timerDisplay = document.getElementById('timer');
const videoPreview = document.getElementById('videoPreview');

startBtn.addEventListener('click', startRecording);
stopBtn.addEventListener('click', stopRecording);

function startRecording() {
    navigator.mediaDevices.getDisplayMedia({ video: true, audio: true })
        .then(stream => {
            mediaRecorder = new MediaRecorder(stream);
            mediaRecorder.start();
            startTimer();
            mediaRecorder.ondataavailable = event => {
                if (event.data.size > 0) {
                    recordedChunks.push(event.data);
                } };
            mediaRecorder.onstop = saveRecording;
        })
        .catch(error => {
            console.error('Error accessing display media:', error);
        });}

function stopRecording() {
    mediaRecorder.stop();
    stopTimer();
}

function saveRecording() {
    const blob = new Blob(recordedChunks, { type: 'video/webm' });  
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.style.display = 'none';
    a.href = url;
    a.download = 'recorded-video.webm';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    recordedChunks = [];
}


function startTimer() {
    timerInterval = setInterval(() => {
        seconds++;
        const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
        const secs = String(seconds % 60).padStart(2, '0');
        timerDisplay.textContent = `${mins}:${secs}`;
    }, 1000);}

function stopTimer() {
    clearInterval(timerInterval);
    seconds = 0;
    timerDisplay.textContent = '00:00';
}

