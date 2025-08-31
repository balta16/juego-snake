// //HTML elements
// const board = document.getElementById("board");
// const scoreBoard = document.getElementById("scoreBoard");
// const startButton = document.getElementById("start");
// const gameOverSign = document.getElementById("gameOver");

// //Game Settings
// const boardSize = 10;
// const gameSpeed = 100;
// const squareTypes = {
//   emptySquare: 0,
//   snakeSquare: 1,
//   foodSquare: 2,
// };

// const directions = {
//   ArrowUp: -10,
//   ArrowDown: 10,
//   ArrowRight: 1,
//   ArrowLeft: -1,
// };

// //Game Variables
// let snake;
// let score;
// let direction;
// let boardSquares;
// let emptySquares;
// let moveInterval;

// const drawSnake = () => {
//   snake.forEach((square) => drawSquare(square, "snakeSquare"));
// };

// const drawSquare = (square, type) => {
//   const [row, column] = square.split("");
//   boardSquares[row][column] = squareTypes[type];
//   const squareElement = document.getElementById(square);
//   squareElement.setAttribute("class", `square ${type}`);

//   if (type === "emptySquare") {
//     emptySquares.push(square);
//   } else {
//     if (emptySquares.indexOf(square) !== -1) {
//       emptySquares.splice(emptySquares.indexOf(square), 1);
//     }
//   }
// };

// const moveSnake = () => {
//   const newSquare = String(
//     Number(snake[snake.length - 1]) + directions[direction]
//   ).padStart(2, "0");
//   const [row, column] = newSquare.split("");

//   if (
//     newSquare < 0 ||
//     newSquare > boardSize * boardSize ||
//     (direction === "ArrowRight" && column == 0) ||
//     (direction === "ArrowLeft" && column == 9) ||
//     boardSquares[row][column] === squareTypes.snakeSquare
//   ) {
//     gameOver();
//   } else {
//     snake.push(newSquare);
//     if (boardSquares[row][column] === squareTypes.foodSquare) {
//       addFood();
//     } else {
//       const emptySquare = snake.shift();
//       drawSquare(emptySquare, "emptySquare");
//     }
//     drawSnake();
//   }
// };

// const addFood = () => {
//   score++;
//   updateScore();
//   createRandomFood();
// };

// const setDirection = (newDirection) => {
//   direction = newDirection;
// };

// const directionEvent = () => {
//   switch (key.code) {
//     case "ArrowUp":
//       direction != "ArrowDown" && setDirection(key.code);
//       break;
//     case "ArrowDown":
//       direction != "ArrowUp" && setDirection(key.code);
//       break;
//     case "ArrowRight":
//       direction != "ArrowLeft" && setDirection(key.code);
//       break;
//     case "ArrowLeft":
//       direction != "ArrowRight" && setDirection(key.code);
//       break;
//   }
// };

// const createRandomFood = () => {
//   const randomEmptySquare =
//     emptySquares[Math.floor(Math.random() * emptySquares.length)];
//   drawSquare(randomEmptySquare, "foodSquare");
// };

// const updateScore = () => {
//   scoreBoard.innerText = score;
// };

// const createBoard = () => {
//   boardSquares.forEach((row, rowIndex) => {
//     row.forEach((column, columnIndex) => {
//       const squareValue = `${rowIndex}${columnIndex}`;
//       const squareElement = document.createElement("div");
//       squareElement.setAttribute("class", "square emptySquare");
//       squareElement.setAttribute("id", squareValue);
//       board.appendChild(squareElement);
//       emptySquares.push(squareValue);
//     });
//   });
// };

// const setGame = () => {
//   snake = ["00", "01", "02", "03"];
//   score = snake.length;
//   direction = "ArrowRight";
//   boardSquares = Array.from(Array(boardSize), () =>
//     new Array(boardSize).fill(squareTypes.emptySquare)
//   );
//   console.log(boardSquares);
//   board.innerHTML = "";
//   emptySquares = [];
//   createBoard();
// };
// const startGame = () => {
//   setGame();
//   gameOverSign.style.display = "none";
//   startButton.disabled = true;
//   drawSnake();
//   updateScore();
//   createRandomFood();
//   document.addEventListener("keydown", directionEvent);
//   moveInterval = setInterval(() => moveSnake(), gameSpeed);
// };

// startButton.addEventListener("click", startGame);

const board = document.getElementById("board");
const scoreBoard = document.getElementById("scoreBoard");
const startButton = document.getElementById("start");
const gameOverSign = document.getElementById("gameOver");

// Game Settings
const boardSize = 10;
const gameSpeed = 150;
const squareTypes = {
  emptySquare: 0,
  snakeSquare: 1,
  foodSquare: 2,
};

const directions = {
  ArrowUp: [-1, 0],
  ArrowDown: [1, 0],
  ArrowRight: [0, 1],
  ArrowLeft: [0, -1],
};

// Game Variables
let snake;
let score;
let direction;
let boardSquares;
let emptySquares;
let moveInterval;

const drawSquare = (square, type) => {
  const [row, column] = square.split("-").map(Number);
  boardSquares[row][column] = squareTypes[type];
  const squareElement = document.getElementById(square);
  squareElement.setAttribute("class", `square ${type}`);

  if (type === "emptySquare") {
    if (!emptySquares.includes(square)) {
      emptySquares.push(square);
    }
  } else {
    const index = emptySquares.indexOf(square);
    if (index !== -1) {
      emptySquares.splice(index, 1);
    }
  }
};

const drawSnake = () => {
  snake.forEach((square) => drawSquare(square, "snakeSquare"));
};

const moveSnake = () => {
  const [headRow, headCol] = snake[snake.length - 1].split("-").map(Number);
  const [dRow, dCol] = directions[direction];
  const newRow = headRow + dRow;
  const newCol = headCol + dCol;
  const newSquare = `${newRow}-${newCol}`;

  // colisiones
  if (
    newRow < 0 ||
    newRow >= boardSize ||
    newCol < 0 ||
    newCol >= boardSize ||
    boardSquares[newRow][newCol] === squareTypes.snakeSquare
  ) {
    gameOver();
    return;
  }

  snake.push(newSquare);
  if (boardSquares[newRow][newCol] === squareTypes.foodSquare) {
    addFood();
  } else {
    const emptySquare = snake.shift();
    drawSquare(emptySquare, "emptySquare");
  }
  drawSnake();
};

const addFood = () => {
  score++;
  updateScore();
  createRandomFood();
};

const setDirection = (newDirection) => {
  direction = newDirection;
};

const directionEvent = (event) => {
  switch (event.code) {
    case "ArrowUp":
      direction !== "ArrowDown" && setDirection(event.code);
      break;
    case "ArrowDown":
      direction !== "ArrowUp" && setDirection(event.code);
      break;
    case "ArrowRight":
      direction !== "ArrowLeft" && setDirection(event.code);
      break;
    case "ArrowLeft":
      direction !== "ArrowRight" && setDirection(event.code);
      break;
  }
};

const createRandomFood = () => {
  const randomEmptySquare =
    emptySquares[Math.floor(Math.random() * emptySquares.length)];
  drawSquare(randomEmptySquare, "foodSquare");
};

const updateScore = () => {
  scoreBoard.innerText = score;
};

const createBoard = () => {
  boardSquares.forEach((row, rowIndex) => {
    row.forEach((_, columnIndex) => {
      const squareValue = `${rowIndex}-${columnIndex}`;
      const squareElement = document.createElement("div");
      squareElement.setAttribute("class", "square emptySquare");
      squareElement.setAttribute("id", squareValue);
      board.appendChild(squareElement);
      emptySquares.push(squareValue);
    });
  });
};

const setGame = () => {
  snake = ["0-0", "0-1", "0-2", "0-3"];
  score = snake.length;
  direction = "ArrowRight";
  boardSquares = Array.from(Array(boardSize), () =>
    new Array(boardSize).fill(squareTypes.emptySquare)
  );
  board.innerHTML = "";
  emptySquares = [];
  createBoard();
};

const startGame = () => {
  setGame();
  gameOverSign.style.display = "none";
  startButton.disabled = true;
  drawSnake();
  updateScore();
  createRandomFood();
  document.addEventListener("keydown", directionEvent);
  moveInterval = setInterval(moveSnake, gameSpeed);
};

const gameOver = () => {
  clearInterval(moveInterval);
  gameOverSign.style.display = "block";
  startButton.disabled = false;
};

startButton.addEventListener("click", startGame);
