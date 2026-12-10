
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const box = 20;

let snake;
let food;
let direction;
let score;
let gameOver;
let timer;

function restartGame() {
    snake = [{ x: 200, y: 200 }];
    food = {
        x: Math.floor(Math.random() * 20) * box,
        y: Math.floor(Math.random() * 20) * box
    };

    direction = "RIGHT";
    score = 0;
    gameOver = false;

    document.getElementById("score").textContent = score;

    clearInterval(timer);
    timer = setInterval(draw, 120);
}

document.addEventListener("keydown", function(event) {
    if (event.key === "ArrowUp" && direction !== "DOWN")
        direction = "UP";

    if (event.key === "ArrowDown" && direction !== "UP")
        direction = "DOWN";

    if (event.key === "ArrowLeft" && direction !== "RIGHT")
        direction = "LEFT";

    if (event.key === "ArrowRight" && direction !== "LEFT")
        direction = "RIGHT";
});

function draw() {
    ctx.clearRect(0, 0, 400, 400);

    // Draw food
    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, box, box);

    // Draw snake
    snake.forEach((part, index) => {
        ctx.fillStyle = index === 0 ? "#00ff88" : "#00bb66";
        ctx.fillRect(part.x, part.y, box - 2, box - 2);
    });

    let head = { ...snake[0] };

    if (direction === "UP") head.y -= box;
    if (direction === "DOWN") head.y += box;
    if (direction === "LEFT") head.x -= box;
    if (direction === "RIGHT") head.x += box;

    // Check collision with walls
    if (head.x < 0 || head.x >= 400 ||
        head.y < 0 || head.y >= 400) {
        endGame();
        return;
    }

    // Check collision with snake body
    const eating = head.x === food.x && head.y === food.y;

    if (snake.some((part, index) =>
        index !== snake.length - 1 || eating
            ? part.x === head.x && part.y === head.y
            : false
    )) {
        endGame();
        return;
    }

    snake.unshift(head);

    if (eating) {
        score += 10;
        document.getElementById("score").textContent = score;

        food = {
            x: Math.floor(Math.random() * 20) * box,
            y: Math.floor(Math.random() * 20) * box
        };
    } else {
        snake.pop();
    }
}

function endGame() {
    clearInterval(timer);
    gameOver = true;

    ctx.fillStyle = "white";
    ctx.font = "30px Arial";
    ctx.fillText("GAME OVER!", 105, 190);
}

restartGame();
