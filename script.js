const ROWS = 15;
const COLS = 50;
const grid = document.getElementById("grid");

let source = null;
let destination = null;

// Create the grid
function createGrid() {
    for (let r = 0; r < ROWS; r++) {
        const rowDiv = document.createElement("div");
        rowDiv.className = "row";
        for (let c = 0; c < COLS; c++) {
            const cell = document.createElement("div");
            cell.className = "cell";
            cell.dataset.row = r;
            cell.dataset.col = c;
            cell.onclick = (event) => handleClick(event, cell, r, c);
            rowDiv.appendChild(cell);
        }
        grid.appendChild(rowDiv);
    }
}

// Handle clicks
function handleClick(event, cell, r, c) {
    if (event.shiftKey) {
        // Toggle obstacle
        cell.classList.toggle("obstacle");
        return;
    }

    if (!source) {
        source = { row: r, col: c };
        cell.classList.add("source");
        return;
    }
    if (!destination) {
        destination = { row: r, col: c };
        cell.classList.add("destination");
        return;
    }

    // Reset grid if user clicks third time
    resetGrid();
    source = { row: r, col: c };
    cell.classList.add("source");
}

// Reset grid
function resetGrid() {
    document.querySelectorAll(".cell").forEach(c =>
        c.classList.remove("source", "destination", "path")
    );
    source = null;
    destination = null;
}

// Fetch path from backend
document.getElementById("findPathBtn").onclick = () => {
    if (source==null || !destination==null) {
        alert("Select source and destination!");
        return;
    }
   
    const obstacles = [];
    document.querySelectorAll(".cell.obstacle").forEach(c => {
        obstacles.push({row: parseInt(c.dataset.row), col: parseInt(c.dataset.col)});
    });

    fetch("http://localhost:5000/shortest-path", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rows: ROWS, cols: COLS, source, destination, obstacles })
    })
    .then(res => res.json())
    .then(data => drawPath(data))
    .catch(err => console.error(err));
}

// Draw path on grid
function drawPath(path) {
    document.querySelectorAll(".cell").forEach(c =>
        c.classList.remove("path")
    );
    path.forEach(p => {
        const sel = `.cell[data-row="${p.row}"][data-col="${p.col}"]`;
        document.querySelector(sel)?.classList.add("path");
    });
}

// Initialize
createGrid();
