const textPaste = document.getElementById("text-paste");
const reader = document.getElementById("reader");
const slider = document.getElementById("wpm-slider");
const wpmDisplay = document.getElementById("wpm-display");

textSnippets = []
snippetIdx = 0;

timerInterval = null;

window.onload = () => {
     wpmDisplay.innerHTML = slider.value;
}

function generateTextSnippets() {
    textSnippets = textPaste.value.split(/\s+/);
}

slider.addEventListener("input", ((e) => {

    if (timerInterval) {
        stop();
        timerInterval = setInterval(() => {
            runWordUpdates();
        }, calculateWPMInterval(slider.value));
    }

    wpmDisplay.innerHTML = slider.value;



}));

function start() {
    if (timerInterval) {
        clearInterval(timerInterval);
    }

    generateTextSnippets();

    timerInterval = setInterval(() => {
        runWordUpdates();
    }, calculateWPMInterval(slider.value));
}

function runWordUpdates() {
    if (snippetIdx < textSnippets.length) {
        displaySnippet(snippetIdx++);
    } else {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

function stop() {
    clearInterval(timerInterval);
}

function restart() {
    snippetIdx = 0;
    displaySnippet(snippetIdx);
}

function displaySnippet(i) {
    const word = textSnippets[i];
    let focusIdx = 0;

    // Determine the focus point (ORP logic)
    if (word.length <= 1) focusIdx = 0;
    else if (word.length <= 5) focusIdx = 1;
    else if (word.length <= 9) focusIdx = 2;
    else focusIdx = 3;


    const left = word.substring(0, focusIdx);
    const focus = word.substring(focusIdx, focusIdx + 1);
    const right = word.substring(focusIdx + 1);

    document.getElementById("left-part").textContent = left;
    document.getElementById("focus-char").textContent = focus;
    document.getElementById("right-part").textContent = right;
}


function calculateWPMInterval(wpm) {
    return (60 / wpm) * 1000
}