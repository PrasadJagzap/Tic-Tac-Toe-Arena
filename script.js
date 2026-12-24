
let currentPlayer = "X";

let cells = document.querySelectorAll(".cell");
let message = document.getElementById("message");
let restartButton = document.getElementById("restart");

let gameActive = true;

// Winning combinations
let winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Add click event to every cell
cells.forEach(function (cell) {
    cell.addEventListener("click", function () {

        if (cell.textContent !== "" || gameActive === false) {
            return;
        }

        cell.textContent = currentPlayer;

        checkWinner();

        if (gameActive === true) {
            changePlayer();
        }
    });
});

// Change player
function changePlayer() {
    if (currentPlayer === "X") {
        currentPlayer = "O";
    } else {
        currentPlayer = "X";
    }

    message.textContent = "Player " + currentPlayer + "'s turn";
}

// Check winner
function checkWinner() {
    for (let combination of winningCombinations) {

        let a = combination[0];
        let b = combination[1];
        let c = combination[2];

        if (
            cells[a].textContent !== "" &&
            cells[a].textContent === cells[b].textContent &&
            cells[b].textContent === cells[c].textContent
        ) {
            message.textContent = "Player " + currentPlayer + " wins!";
            gameActive = false;
            return;
        }
    }

    // Check draw
    let isDraw = true;

    cells.forEach(function (cell) {
        if (cell.textContent === "") {
            isDraw = false;
        }
    });

    if (isDraw === true) {
        message.textContent = "It's a draw!";
        gameActive = false;
    }
}

// Restart game
restartButton.addEventListener("click", function () {

    cells.forEach(function (cell) {
        cell.textContent = "";
    });

    currentPlayer = "X";
    gameActive = true;

    message.textContent = "Player X's turn";
});
