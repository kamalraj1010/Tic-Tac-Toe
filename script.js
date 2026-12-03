// ---------- 1. Variables ----------
let board = ["", "", "", "", "", "", "", "", ""]; // 9 cells, empty at start
let currentPlayer = "X";                           // X always starts
let gameOver = false;                              // true when game ends

// All 8 ways to win (each is a list of 3 cell positions)
const winningCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6]             // diagonals
];

// ---------- 2. Get elements from the page ----------
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart");

// ---------- 3. Handle a player's move ----------
function handleMove(event) {
  const cell = event.target;
  const index = cell.dataset.index; // which cell was clicked (0-8)

  // Ignore the click if the cell is taken or the game is over
  if (board[index] !== "" || gameOver) {
    return;
  }

  // Save the move and show it on screen
  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase()); // adds class "x" or "o"

  // Check the result of this move
  if (checkWinner()) {
    statusText.textContent = "🎉 Player " + currentPlayer + " wins!";
    gameOver = true;
  } else if (checkDraw()) {
    statusText.textContent = "It's a draw!";
    gameOver = true;
  } else {
    switchPlayer();
  }
}

// ---------- 4. Check for a winner ----------
function checkWinner() {
  for (let i = 0; i < winningCombinations.length; i++) {
    const [a, b, c] = winningCombinations[i];

    // Are the three cells filled AND the same?
    if (board[a] !== "" && board[a] === board[b] && board[a] === board[c]) {
      // Highlight the winning cells
      cells[a].classList.add("win");
      cells[b].classList.add("win");
      cells[c].classList.add("win");
      return true;
    }
  }
  return false;
}

// ---------- 5. Check for a draw ----------
function checkDraw() {
  // A draw = no empty cells left (we only call this if nobody won)
  for (let i = 0; i < board.length; i++) {
    if (board[i] === "") {
      return false;
    }
  }
  return true;
}

// ---------- 6. Switch players ----------
function switchPlayer() {
  if (currentPlayer === "X") {
    currentPlayer = "O";
  } else {
    currentPlayer = "X";
  }
  statusText.textContent = "Player " + currentPlayer + "'s turn";
}

// ---------- 7. Restart the game ----------
function restartGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameOver = false;
  statusText.textContent = "Player X's turn";

  for (let i = 0; i < cells.length; i++) {
    cells[i].textContent = "";
    cells[i].classList.remove("x", "o", "win");
  }
}

// ---------- 8. Event listeners ----------
for (let i = 0; i < cells.length; i++) {
  cells[i].addEventListener("click", handleMove);
}
restartButton.addEventListener("click", restartGame);
