const boardElement = document.getElementById('board');
const statusElement = document.getElementById('status');
let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;
let isAiMode = true; // Set to true by default to test it!

const winningConditions = [
    // Horizontal Lines (Rows)
    { combo: [0, 1, 2], style: { width: "90%", height: "6px", top: "16.5%", left: "5%", transform: "none" } },
    { combo: [3, 4, 5], style: { width: "90%", height: "6px", top: "50%", left: "5%", transform: "none" } },
    { combo: [6, 7, 8], style: { width: "90%", height: "6px", top: "83.5%", left: "5%", transform: "none" } },
    
    // Vertical Lines (Columns)
    { combo: [0, 3, 6], style: { width: "6px", height: "90%", top: "5%", left: "16.5%", transform: "none" } },
    { combo: [1, 4, 7], style: { width: "6px", height: "90%", top: "5%", left: "50%", transform: "none" } },
    { combo: [2, 5, 8], style: { width: "6px", height: "90%", top: "5%", left: "83.5%", transform: "none" } },
    
    // Diagonal Lines - These use center-based rotation
    { combo: [0, 4, 8], style: { width: "120%", height: "6px", top: "50%", left: "-10%", transform: "rotate(45deg)", transformOrigin: "center" } },
    { combo: [2, 4, 6], style: { width: "120%", height: "6px", top: "50%", left: "-10%", transform: "rotate(-45deg)", transformOrigin: "center" } }
];
function getPlayerName(player) {
    const nameX = document.getElementById('p1-name').value.trim();
    const nameO = document.getElementById('p2-name').value.trim();

    if (player === "X") return nameX !== "" ? nameX : "Player X";
    if (player === "O") {
        if (isAiMode) return "Computer"; // Auto-name if playing AI
        return nameO !== "" ? nameO : "Player O";
    }
}
function createBoard() {
    boardElement.innerHTML = '<div id="winning-line"></div>';
    for (let i = 0; i < 9; i++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');
        // We use a listener instead of onclick attribute for better stability
        cell.addEventListener('click', () => makeMove(i));
        cell.id = `cell-${i}`;
        boardElement.appendChild(cell);
    }
}

function makeMove(index) {
    // Only allow move if cell is empty, game is active, and it's Player X's turn
    if (board[index] === "" && gameActive && currentPlayer === "X") {
        executeMove(index, "X");

        // If AI mode is on and game isn't over, make computer move
        if (gameActive && isAiMode) {
            statusElement.innerText = "Computer is thinking...";
            setTimeout(computerMove, 600); // Small delay feels more real
        }
    }
}

function computerMove() {
    if (!gameActive) return;

    // Find all empty spots
    const availableMoves = [];
    board.forEach((val, idx) => {
        if (val === "") availableMoves.push(idx);
    });

    if (availableMoves.length > 0) {
        const randomIndex = availableMoves[Math.floor(Math.random() * availableMoves.length)];
        executeMove(randomIndex, "O");
    }
}

function executeMove(index, player) {
    board[index] = player;
    const cell = document.getElementById(`cell-${index}`);
    cell.innerText = player;
    cell.style.color = player === "X" ? "white" : "#00ffcc"; // Different colors

    const win = checkWin(player);
    if (win) {
        statusElement.innerText = `Player ${player} Wins!`;
        drawWinningLine(win);
        gameActive = false;
    } else if (!board.includes("")) {
        statusElement.innerText = "It's a Draw!";
        gameActive = false;
    } else {
        currentPlayer = (player === "X") ? "O" : "X";
        statusElement.innerText = isAiMode && currentPlayer === "O" ? "Computer's Turn" : `Player ${currentPlayer}'s Turn`;
    }
}

function checkWin(player) {
    return winningConditions.find(condition => {
        return condition.combo.every(index => board[index] === player);
    });
}

function drawWinningLine(win) {
    const line = document.getElementById('winning-line');
    line.style.display = 'block';
    line.style.width = win.style.width;
    line.style.height = win.style.height;
    line.style.top = win.style.top;
    line.style.left = win.style.left;
    line.style.transform = win.style.transform;
    // This is key for diagonal alignment
    line.style.transformOrigin = win.style.transformOrigin || "center"; 
}

function toggleMode() {
    isAiMode = !isAiMode;
    document.getElementById('mode-btn').innerText = isAiMode ? "Mode: vs Computer" : "Mode: vs Friend";
    resetGame();
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;
    statusElement.innerText = "Player X's Turn";
    document.querySelectorAll('.cell').forEach(cell => cell.innerText = "");
    const line = document.getElementById('winning-line');
    if (line) line.style.display = 'none';
}

createBoard();
