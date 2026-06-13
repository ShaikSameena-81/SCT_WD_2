// Scope our app execution cleanly within DOMContentLoaded for safety lifecycle execution
document.addEventListener('DOMContentLoaded', () => {

    // --- State Variables ---
    let startTime = 0;
    let elapsedTime = 0;
    let timerInterval = null; // Storing the operational tracking handle
    let isRunning = false;
    let lapCounter = 0;
    let rawLapsArray = []; // Stores numeric millisecond data to accurately identify the min/best lap

    // --- DOM Elements Cache Hooking ---
    const hoursDisplay = document.getElementById('hours');
    const minutesDisplay = document.getElementById('minutes');
    const secondsDisplay = document.getElementById('seconds');
    const millisecondsDisplay = document.getElementById('milliseconds');

    const startBtn = document.getElementById('start-btn');
    const lapBtn = document.getElementById('lap-btn');
    const resetBtn = document.getElementById('reset-btn');
    const clearLapsBtn = document.getElementById('clear-laps-btn');

    const lapsCard = document.getElementById('laps-card');
    const lapsList = document.getElementById('laps-list');

    /* ==========================================================================
       1. CORE STOPWATCH TIMING LOGIC MECHANISMS
       ========================================================================== */
    
    function startTimer() {
        if (isRunning) return; // Core Guardrail: Prevents duplicate intervals completely
        
        isRunning = true;
        // Offsetting relative system date performance timestamp against previously logged runtime
        startTime = Date.now() - elapsedTime;
        
        timerInterval = setInterval(() => {
            elapsedTime = Date.now() - startTime;
            updateDisplayRender(elapsedTime);
        }, 10); // Run at 10 millisecond resolution intervals for smooth UI tracking

        // Mutate control layouts UI configurations
        toggleUIState(true);
    }

    function pauseTimer() {
        if (!isRunning) return;
        
        isRunning = false;
        clearInterval(timerInterval);
        
        toggleUIState(false);
    }

    function resetTimer() {
        // Safe lifecycle guard checking clean configurations closure
        isRunning = false;
        clearInterval(timerInterval);
        timerInterval = null;
        elapsedTime = 0;
        lapCounter = 0;
        rawLapsArray = [];

        // Visual Display Resets
        updateDisplayRender(0);
        lapsList.innerHTML = '';
        lapsCard.classList.add('hidden');

        // Total reset to default initial disabled UI state
        startBtn.innerHTML = `<i class="fa-solid fa-play"></i> Start`;
        startBtn.className = "btn btn-start";
        lapBtn.disabled = true;
        resetBtn.disabled = true;
    }

    /* ==========================================================================
       2. REFORMATTING TIME CONVERSION & RENDERING DATA LAYERS
       ========================================================================== */
    
    function updateDisplayRender(timeInMs) {
        // Technical breakdowns logic math equations processing extraction variables
        let totalCentiseconds = Math.floor(timeInMs / 10);
        let totalSeconds = Math.floor(totalCentiseconds / 100);
        let totalMinutes = Math.floor(totalSeconds / 60);
        let hours = Math.floor(totalMinutes / 60);

        // Modulo calculations adjustments processing
        let msStr = String(totalCentiseconds % 100).padStart(2, '0');
        let secStr = String(totalSeconds % 60).padStart(2, '0');
        let minStr = String(totalMinutes % 60).padStart(2, '0');
        let hrStr = String(hours).padStart(2, '0');

        // Write strings tracking values out over target DOM text strings blocks variables
        hoursDisplay.textContent = hrStr;
        minutesDisplay.textContent = minStr;
        secondsDisplay.textContent = secStr;
        millisecondsDisplay.textContent = msStr;
    }

    // Returns a cleanly formatted text block of raw milliseconds tracking to string elements
    function formatTimeToString(timeInMs) {
        let cs = String(Math.floor(timeInMs / 10) % 100).padStart(2, '0');
        let s = String(Math.floor(timeInMs / 1000) % 60).padStart(2, '0');
        let m = String(Math.floor(timeInMs / 60000) % 60).padStart(2, '0');
        let h = String(Math.floor(timeInMs / 3600000)).padStart(2, '0');
        return `${h}:${m}:${s}.${cs}`;
    }

    /* ==========================================================================
       3. LAP ARTIFACT MANAGEMENT LAYER (Bonus Feature Integration)
       ========================================================================== */
    
    function recordLap() {
        if (!isRunning) return;
        
        lapCounter++;
        lapsCard.classList.remove('hidden');

        // Capture total elapsed time for this lap entry point
        rawLapsArray.push(elapsedTime);

        // Generate matching dynamic structural DOM objects markup text nodes structures
        const li = document.createElement('li');
        li.dataset.lapTime = elapsedTime; // Set dataset parameter targeting property for easy reading checks
        li.innerHTML = `
            <span class="lap-number">Lap ${lapCounter}</span>
            <span class="lap-time">${formatTimeToString(elapsedTime)}</span>
        `;

        // Insert new lap at the top of the list
        lapsList.insertBefore(li, lapsList.firstChild);

        // Recalculate best lap highlight positions
        evaluateBestLapHighlight();
    }

    function evaluateBestLapHighlight() {
        // Ensure we have multiple lap options recorded to evaluate a baseline highlight minimum differential performance
        if (rawLapsArray.length <= 1) return;

        // Extract minimum time track item
        const lowestTimeVal = Math.min(...rawLapsArray);

        // Loop over dynamic child nodes inside container to apply clean best-lap visual classes highlights
        const lapItems = lapsList.querySelectorAll('li');
        lapItems.forEach(item => {
            if (Number(item.dataset.lapTime) === lowestTimeVal) {
                item.classList.add('best-lap');
            } else {
                item.classList.remove('best-lap');
            }
        });
    }

    /* ==========================================================================
       4. UI CONFIGURATION MANAGER & CONTROLS HELPER
       ========================================================================== */
    
    function toggleUIState(activePlaying) {
        if (activePlaying) {
            startBtn.innerHTML = `<i class="fa-solid fa-pause"></i> Pause`;
            startBtn.className = "btn btn-pause";
            lapBtn.disabled = false;
            resetBtn.disabled = true; // Block resets completely during runtime monitoring cycles tracking
        } else {
            startBtn.innerHTML = `<i class="fa-solid fa-play"></i> Resume`;
            startBtn.className = "btn btn-start";
            lapBtn.disabled = true;
            resetBtn.disabled = false;
        }
    }

    /* ==========================================================================
       5. EVENTS ASSIGNMENT DRIVERS & KEYBOARD SHORTCUTS
       ========================================================================== */
    
    // Mouse Event Actions
    startBtn.addEventListener('click', () => isRunning ? pauseTimer() : startTimer());
    lapBtn.addEventListener('click', recordLap);
    resetBtn.addEventListener('click', resetTimer);
    clearLapsBtn.addEventListener('click', () => {
        lapsList.innerHTML = '';
        lapsCard.classList.add('hidden');
        rawLapsArray = [];
        lapCounter = 0;
    });

    // Keyboard Shortcuts Logic Driver Implementation (Bonus Feature)
    window.addEventListener('keydown', (e) => {
        // Prevent default browser reactions if matching hotkeys trigger active context bindings execution targets
        const activeKey = e.key.toLowerCase();
        
        if (e.key === " " || activeKey === "spacebar") {
            e.preventDefault(); 
            isRunning ? pauseTimer() : startTimer();
        } else if (activeKey === 'l') {
            e.preventDefault();
            if (!lapBtn.disabled) recordLap();
        } else if (activeKey === 'r') {
            e.preventDefault();
            if (!resetBtn.disabled) resetTimer();
        }
    });
});