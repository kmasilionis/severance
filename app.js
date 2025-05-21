// Global variables for selection
let isSelecting = false;
let selectionStartCell = null;
let selectedCells = [];

// Function to generate and display a grid of random numbers
function generateNumberGrid(rows, cols) {
    const dataFieldContainer = document.getElementById('data-field-container');

    // Clear any existing content
    if (dataFieldContainer) {
        dataFieldContainer.innerHTML = '';

        // Create a table element for the grid
        const table = document.createElement('table');

        // Loop for rows
        for (let i = 0; i < rows; i++) {
            const tr = document.createElement('tr');

            // Loop for columns
            for (let j = 0; j < cols; j++) {
                const td = document.createElement('td');
                td.dataset.row = i; // Store row index
                td.dataset.col = j; // Store column index
                const randomNumber = Math.floor(Math.random() * 10); // Random integer between 0 and 9
                td.textContent = randomNumber;
                td.addEventListener('mousedown', handleCellMouseDown);
                td.addEventListener('mouseover', handleCellMouseOver);
                // mouseup listener will be on the document
                tr.appendChild(td);
            }
            table.appendChild(tr);
        }
        dataFieldContainer.appendChild(table);
    } else {
        console.error("Error: data-field-container not found!");
    }
}

// Helper function to clear existing selection
function clearSelection() {
    selectedCells.forEach(cell => cell.classList.remove('selected-cell'));
    selectedCells = [];
    selectionStartCell = null;
}

// Event handler for mousedown on a cell
function handleCellMouseDown(event) {
    isSelecting = true;
    clearSelection(); // Clear any previous selection

    selectionStartCell = event.target;
    event.target.classList.add('selected-cell');
    selectedCells.push(event.target);
    // console.log('Mousedown on cell:', selectionStartCell.dataset.row, selectionStartCell.dataset.col);
}

// Event handler for mouseover on a cell
function handleCellMouseOver(event) {
    if (!isSelecting || !selectionStartCell) return;

    const currentCell = event.target;
    // Clear previous drag selection (cells selected during the current drag, except the start cell)
    selectedCells.forEach(cell => {
        if (cell !== selectionStartCell) { // Keep the initial mousedown cell selected
            cell.classList.remove('selected-cell');
        }
    });
    selectedCells = [selectionStartCell]; // Reset to only the start cell

    const cellsInRect = getCellsInRectangle(selectionStartCell, currentCell);
    cellsInRect.forEach(cell => {
        if (cell !== selectionStartCell && !cell.classList.contains('selected-cell')) {
            cell.classList.add('selected-cell');
            selectedCells.push(cell);
        }
    });
    // console.log('Mouseover, selected cells:', selectedCells.length);
}

// Event handler for mouseup on the document
function handleMouseUp() {
    isSelecting = false;
    if (selectedCells.length > 0) {
        // Optional: Log selected cells
        // console.log("Selection finalized. Selected cells:", selectedCells.map(c => `(${c.dataset.row},${c.dataset.col})`).join(', '));
        // console.log("Values:", selectedCells.map(c => c.textContent).join(', '));
    }
}

// Helper function to get all cells within a rectangle defined by startCell and endCell
function getCellsInRectangle(startCell, endCell) {
    const cells = [];
    if (!startCell || !endCell) return cells;

    const startRow = parseInt(startCell.dataset.row);
    const startCol = parseInt(startCell.dataset.col);
    const endRow = parseInt(endCell.dataset.row);
    const endCol = parseInt(endCell.dataset.col);

    const minRow = Math.min(startRow, endRow);
    const maxRow = Math.max(startRow, endRow);
    const minCol = Math.min(startCol, endCol);
    const maxCol = Math.max(startCol, endCol);

    const allTdElements = document.querySelectorAll('#data-field-container td');
    allTdElements.forEach(td => {
        const row = parseInt(td.dataset.row);
        const col = parseInt(td.dataset.col);
        if (row >= minRow && row <= maxRow && col >= minCol && col <= maxCol) {
            cells.push(td);
        }
    });
    return cells;
}


// Call the function on page load
document.addEventListener('DOMContentLoaded', () => {
    generateNumberGrid(20, 30); // Generate a 20x30 grid
    document.addEventListener('mouseup', handleMouseUp); // Listen for mouseup on the whole document

    const binContainers = document.querySelectorAll('.bin-container');
    binContainers.forEach(bin => {
        bin.addEventListener('click', handleBinClick);
    });
});

// Event handler for clicking on a bin
function handleBinClick(event) {
    if (selectedCells.length === 0) {
        // console.log("No cells selected to drop into the bin.");
        return; // Nothing to do if no cells are selected
    }

    const clickedBin = event.currentTarget; // Get the .bin-container element
    const binId = clickedBin.dataset.binId;
    const feedbackArea = document.getElementById('feedback-area');

    if (!feedbackArea) {
        console.error("Feedback area not found!");
        return;
    }

    if (!binId) {
        console.error("Clicked bin has no data-bin-id attribute!");
        feedbackArea.textContent = "ERROR: BIN HAS NO ID";
        setTimeout(() => feedbackArea.textContent = "", 3000);
        return;
    }

    const sumOfSelected = getSumOfSelectedCells();
    const numberOfSelected = selectedCells.length;
    let isCorrect = false;

    // Implement Simple Logic based on binId
    switch (binId) {
        case '1': // Bin 1: "Correct" if sum is even.
            isCorrect = sumOfSelected % 2 === 0;
            break;
        case '2': // Bin 2: "Correct" if sum is odd.
            isCorrect = sumOfSelected % 2 !== 0;
            break;
        case '3': // Bin 3: "Correct" if sum is > 20.
            isCorrect = sumOfSelected > 20;
            break;
        case '4': // Bin 4: "Correct" if selectedCells.length > 3.
            isCorrect = numberOfSelected > 3;
            break;
        case '5': // Bin 5: Always "Correct"
            isCorrect = true;
            // To test "Incorrect": isCorrect = false;
            break;
        default:
            console.error("Unknown bin ID:", binId);
            feedbackArea.textContent = "ERROR: UNKNOWN BIN ID";
            setTimeout(() => feedbackArea.textContent = "", 3000);
            return;
    }

    if (isCorrect) {
        feedbackArea.textContent = "REFINEMENT SUCCESSFUL";
        // "Simulate" flying numbers - for now, just make them blank and log
        selectedCells.forEach(cell => {
            cell.textContent = ''; // Make cell blank as it's "moved"
            cell.classList.add('cell-flying');

            setTimeout(() => {
                cell.classList.remove('cell-flying');
            }, 300);
        });

        // Update Bin Progress
        const binProgressBarFill = clickedBin.querySelector('.bin-progress-bar-fill');
        if (binProgressBarFill) {
            let currentWidth = parseFloat(binProgressBarFill.style.width) || 0;
            let newWidth = Math.min(currentWidth + 10 * numberOfSelected, 100);
            binProgressBarFill.style.width = newWidth + '%';
        }

        // Update Overall Progress
        const overallProgressBarFill = document.getElementById('overall-progress-bar-fill');
        if (overallProgressBarFill) {
            let currentOverallWidth = parseFloat(overallProgressBarFill.style.width) || 0;
            let newOverallWidth = Math.min(currentOverallWidth + 2 * numberOfSelected, 100);
            overallProgressBarFill.style.width = newOverallWidth + '%';
        }

        // Update Temper Labels
        const temperSpans = clickedBin.querySelectorAll('.temper-labels span');
        if (temperSpans.length === 4) { // WO, FR, DR, MA
            temperSpans.forEach(span => {
                let parts = span.textContent.split(':'); // e.g., "WO:0"
                let temperName = parts[0];
                let currentValue = parseInt(parts[1]);
                let increment = Math.floor(Math.random() * 3) + 1; // Increment by 1, 2, or 3
                span.textContent = temperName + ':' + (currentValue + increment);
            });
        } else {
            console.warn("Could not find all 4 temper spans in bin:", binId);
        }

        console.log(`Dropped ${numberOfSelected} numbers (sum: ${sumOfSelected}) into Bin ${binId}. REFINEMENT SUCCESSFUL.`);
        clearSelection(); // Clear the selection from the grid
    } else {
        feedbackArea.textContent = "REFINEMENT FAILED. DATA INCORRECT FOR BIN. (👎)";
        // Do NOT update progress.
        // Do NOT clear selection, allowing the user to try another bin or re-select.
        console.log(`Attempted to drop ${numberOfSelected} numbers (sum: ${sumOfSelected}) into Bin ${binId}. REFINEMENT FAILED.`);
    }

    // Clear feedback message after a few seconds
    setTimeout(() => {
        feedbackArea.textContent = "";
    }, 3000); // Display feedback for 3 seconds
}

// Helper function to get the sum of numbers in selected cells
function getSumOfSelectedCells() {
    let sum = 0;
    selectedCells.forEach(cell => {
        // Only consider cells that currently have a number in them for the sum.
        // This check is important if cells can be blanked by successful drops.
        if (cell.textContent.trim() !== "") {
            const value = parseInt(cell.textContent, 10);
            if (!isNaN(value)) {
                sum += value;
            }
        }
    });
    return sum;
}
