
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const modeSelect = document.getElementById("mode");
const symbolSelect = document.getElementById("symbol");

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

let board = Array(9).fill("");
let currentPlayer = "X";
let humanSymbol = "X";
let gameActive = true;
let computerThinking = false;

let scores = { X: 0, O: 0 };

function isComputerTurn() {
    return modeSelect.value === "pvc" &&
           currentPlayer !== humanSymbol;
}

function checkWinner(player, state = board) {
    return winningCombinations.some(combo =>
        combo.every(index => state[index] === player)
    );
}

function updateScore() {
    document.getElementById("x-score").textContent = scores.X;
    document.getElementById("o-score").textContent = scores.O;

    document.getElementById("x-name").textContent =
        modeSelect.value === "pvc" && humanSymbol !== "X"
            ? "Computer (X)" : "Player X";

    document.getElementById("o-name").textContent =
        modeSelect.value === "pvc" && humanSymbol !== "O"
            ? "Computer (O)" : "Player O";
}

function updateBoard() {
    cells.forEach((cell, index) => {
        cell.textContent = board[index];
        cell.style.color =
            board[index] === "X" ? "#38bdf8" : "#facc15";
        cell.disabled =
            !gameActive || board[index] !== "" ||
            computerThinking || isComputerTurn();
    });
}

function finishGame() {
    if (checkWinner(currentPlayer)) {
        statusText.textContent =
            modeSelect.value === "pvc"
                ? (currentPlayer === humanSymbol
                    ? "You win!"
                    : "Computer wins!")
                : "Player " + currentPlayer + " wins!";

        scores[currentPlayer]++;
        gameActive = false;
        updateScore();
        updateBoard();
        return true;
    }

    if (board.every(cell => cell !== "")) {
        statusText.textContent = "It's a Draw!";
        gameActive = false;
        updateBoard();
        return true;
    }

    return false;
}

function makeMove(index) {
    if (!gameActive || board[index] !== "" ||
        computerThinking || isComputerTurn()) return;

    board[index] = currentPlayer;

    if (finishGame()) return;

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    updateTurn();
}

function updateTurn() {
    updateBoard();

    if (isComputerTurn()) {
        statusText.textContent = "Computer is thinking...";
        computerThinking = true;
        updateBoard();

        setTimeout(() => {
            computerMove();
        }, 600);
    } else {
        computerThinking = false;
        statusText.textContent =
            "Player " + currentPlayer + "'s turn";
        updateBoard();
    }
}

// Medium difficulty computer
function computerMove() {
    if (!gameActive) return;

    const computer = currentPlayer;
    const human = humanSymbol;

    function findWinningMove(player) {
        for (let i = 0; i < 9; i++) {
            if (board[i] === "") {
                let testBoard = [...board];
                testBoard[i] = player;

                if (checkWinner(player, testBoard)) {
                    return i;
                }
            }
        }
        return -1;
    }

    let move = findWinningMove(computer);

    // Block the human's winning move
    if (move === -1) {
        move = findWinningMove(human);
    }

    // Prefer the center
    if (move === -1 && board[4] === "") {
        move = 4;
    }

    // Prefer a corner
    if (move === -1) {
        const corners = [0, 2, 6, 8]
            .filter(i => board[i] === "");

        if (corners.length > 0) {
            move = corners[
                Math.floor(Math.random() * corners.length)
            ];
        }
    }

    // Otherwise choose a random empty cell
    if (move === -1) {
        const empty = board
            .map((value, index) => value === "" ? index : -1)
            .filter(index => index !== -1);

        if (empty.length > 0) {
            move = empty[
                Math.floor(Math.random() * empty.length)
            ];
        }
    }

    if (move !== -1) {
        board[move] = computer;
    }

    computerThinking = false;

    if (finishGame()) return;

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    updateTurn();
}

function restartGame() {
    board = Array(9).fill("");
    currentPlayer = "X";
    gameActive = true;
    computerThinking = false;

    humanSymbol = symbolSelect.value;

    updateScore();

    if (modeSelect.value === "pvc" &&
        humanSymbol === "O") {
        updateTurn();
    } else {
        statusText.textContent =
            "Player " + currentPlayer + "'s turn";
        updateBoard();
    }
}

cells.forEach((cell, index) => {
    cell.addEventListener("click", () => {
        makeMove(index);
    });
});

document.getElementById("restart")
    .addEventListener("click", restartGame);

document.getElementById("reset-score")
    .addEventListener("click", () => {
        scores = { X: 0, O: 0 };
        updateScore();
        restartGame();
    });

modeSelect.addEventListener("change", restartGame);
symbolSelect.addEventListener("change", restartGame);

// Start the game
restartGame();
