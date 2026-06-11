// Target UI Component Links
const canvas = document.getElementById('array-canvas');
const generateBtn = document.getElementById('generate-btn');
const sortBtn = document.getElementById('sort-btn');
const algorithmSelector = document.getElementById('algorithm-selector');
const consoleReadout = document.getElementById('console-readout');

// App Global State Storage Architecture
let targetArrayData = [];
const TOTAL_ELEMENTS_COUNT = 15; // Balanced number of tracking bars to display cleanly

// Helper Timer Script: Forces the code to pause execution for a split second to create the tracking frames animation
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Dynamic Array Generation Routine
function generateRandomArrayData() {
    targetArrayData = [];
    canvas.innerHTML = ''; // Wipe old elements cleanly
    consoleReadout.innerText = "Generated new unindexed dataset array bounds. Ready to sort.";

    for (let i = 0; i < TOTAL_ELEMENTS_COUNT; i++) {
        // Generate values representing custom measurement heights (15 to 95)
        const randomValue = Math.floor(Math.random() * (95 - 15) + 15);
        targetArrayData.push(randomValue);

        // Build matching HTML element components for the structural grid
        const dataBarNode = document.createElement('div');
        dataBarNode.className = "array-bar";
        dataBarNode.id = `bar-${i}`;
        dataBarNode.style.height = `${randomValue * 3}px`; // Scale rendering multiplier
        dataBarNode.innerText = randomValue;

        canvas.appendChild(dataBarNode);
    }
    toggleInterfaceControls(false); // Enable the action buttons
}

// Visual State Swapping Updates Utility
function updateBarVisualState(index, heightValue, cssClass) {
    const targetNode = document.getElementById(`bar-${index}`);
    if (targetNode) {
        targetNode.style.height = `${heightValue * 3}px`;
        targetNode.innerText = heightValue;
        
        // Remove tracking classes and reset to active loop target parameters
        targetNode.className = "array-bar";
        if (cssClass) targetNode.classList.add(cssClass);
    }
}

// --- VISUAL ALGORITHMIC PIPELINE A: BUBBLE SORT ---
async function executeBubbleSortAlgorithm() {
    const len = targetArrayData.length;
    consoleReadout.innerText = "RUNNING ANALYSIS: Initializing Bubble Sort looping metrics...";

    for (let i = 0; i < len; i++) {
        for (let j = 0; j < len - i - 1; j++) {
            // Highlight active index pointer boundaries under comparison review
            updateBarVisualState(j, targetArrayData[j], "bar-compare");
            updateBarVisualState(j + 1, targetArrayData[j + 1], "bar-compare");
            
            await sleep(180); // Speed modifier pause delay framework

            if (targetArrayData[j] > targetArrayData[j + 1]) {
                consoleReadout.innerText = `SWAP TRANSACTION: Element value ${targetArrayData[j]} is greater than ${targetArrayData[j + 1]}. Inverting index nodes.`;
                
                // Swap internal state index references
                let tempHolder = targetArrayData[j];
                targetArrayData[j] = targetArrayData[j + 1];
                targetArrayData[j + 1] = tempHolder;

                // Re-render matching height modifications onto active frame canvases
                updateBarVisualState(j, targetArrayData[j], "bar-compare");
                updateBarVisualState(j + 1, targetArrayData[j + 1], "bar-compare");
            } else {
                consoleReadout.innerText = `EVALUATION: Element ${targetArrayData[j]} is correctly positioned ahead of ${targetArrayData[j + 1]}. Advancing loop pointers.`;
            }

            // Return indices to background structural slate properties
            updateBarVisualState(j, targetArrayData[j]);
            updateBarVisualState(j + 1, targetArrayData[j + 1]);
        }
        // Mark finalized trailing indices as safely sorted
        updateBarVisualState(len - i - 1, targetArrayData[len - i - 1], "bar-sorted");
    }
    consoleReadout.innerText = "SUCCESS: Array sorting execution vector stabilized. Dataset complete.";
}

// --- VISUAL ALGORITHMIC PIPELINE B: SELECTION SORT ---
async function executeSelectionSortAlgorithm() {
    const len = targetArrayData.length;
    consoleReadout.innerText = "RUNNING ANALYSIS: Initializing Selection Sort tracking sweeps...";

    for (let i = 0; i < len; i++) {
        let minimumIndex = i;
        updateBarVisualState(minimumIndex, targetArrayData[minimumIndex], "bar-compare");

        for (let j = i + 1; j < len; j++) {
            updateBarVisualState(j, targetArrayData[j], "bar-compare");
            await sleep(120);

            if (targetArrayData[j] < targetArrayData[minimumIndex]) {
                updateBarVisualState(minimumIndex, targetArrayData[minimumIndex]); // Release previous minimum view
                minimumIndex = j;
                updateBarVisualState(minimumIndex, targetArrayData[minimumIndex], "bar-compare");
                consoleReadout.innerText = `UPDATE MINIMUM: Identified new relative local minimum node value (${targetArrayData[minimumIndex]}) at index entry position ${j}.`;
            } else {
                updateBarVisualState(j, targetArrayData[j]);
            }
        }

        if (minimumIndex !== i) {
            consoleReadout.innerText = `SWAP TRANSACTION: Shifting index minimum element ${targetArrayData[minimumIndex]} into base level partition slot ${i}.`;
            let tempHolder = targetArrayData[i];
            targetArrayData[i] = targetArrayData[minimumIndex];
            targetArrayData[minimumIndex] = tempHolder;
            
            updateBarVisualState(minimumIndex, targetArrayData[minimumIndex]);
        }
        
        // Mark structural boundary partition locked index as complete
        updateBarVisualState(i, targetArrayData[i], "bar-sorted");
    }
    consoleReadout.innerText = "SUCCESS: Array sorting execution vector stabilized. Dataset complete.";
}

// Safety System Toggler Utility
function toggleInterfaceControls(shouldDisable) {
    generateBtn.disabled = shouldDisable;
    sortBtn.disabled = shouldDisable;
    algorithmSelector.disabled = shouldDisable;
}

// Router Event Listeners Wire-up
generateBtn.addEventListener('click', generateRandomArrayData);

sortBtn.addEventListener('click', async () => {
    toggleInterfaceControls(true); // Prevent multi-click collision thread breaks
    const matchingStrategy = algorithmSelector.value;

    if (matchingStrategy === "bubble") {
        await executeBubbleSortAlgorithm();
    } else if (matchingStrategy === "selection") {
        await executeSelectionSortAlgorithm();
    }
    
    generateBtn.disabled = false; // Allow users to re-scramble and try alternative algorithms
});

// Build initialization view profiles instantly on loader frames mounting
window.addEventListener('DOMContentLoaded', generateRandomArrayData);