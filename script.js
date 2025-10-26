const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const menu = document.getElementById('menu');
const startBtn = document.getElementById('startBtn');
const scoreBox = document.getElementById('scoreBox');
const scoreSpan = document.getElementById('score');
const controls = document.getElementById('controls');

const upBtn = document.getElementById('upBtn');
const downBtn = document.getElementById('downBtn');
const leftBtn = document.getElementById('leftBtn');
const rightBtn = document.getElementById('rightBtn');

const boxSize = 20;
const gridX = canvas.width / boxSize;
const gridY = canvas.height / boxSize;

let snake, direction, food, score, gameInterval, running;

function initGame() {
    snake = [{x: Math.floor(gridX/2), y: Math.floor(gridY/2)}];
    direction = 'RIGHT';
    score = 0;
    scoreSpan.textContent = score;
    placeFood();
    running = true;
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Dibuja la serpiente
    for (let i = 0; i < snake.length; i++) {
        ctx.fillStyle = i === 0 ? "#7ed957" : "#bdfca1";
        ctx.fillRect(snake[i].x * boxSize, snake[i].y * boxSize, boxSize, boxSize);
        ctx.strokeStyle = "#fff";
        ctx.strokeRect(snake[i].x * boxSize, snake[i].y * boxSize, boxSize, boxSize);
    }

    // Dibuja la comida
    ctx.fillStyle = "#ff8896";
    ctx.beginPath();
    ctx.arc(food.x * boxSize + boxSize/2, food.y * boxSize + boxSize/2, boxSize/2.2, 0, 2*Math.PI);
    ctx.fill();
}

function update() {
    if (!running) return;

    let head = { ...snake[0] };
    if (direction === 'RIGHT') head.x++;
    if (direction === 'LEFT') head.x--;
    if (direction === 'UP') head.y--;
    if (direction === 'DOWN') head.y++;

    // Choca con la pared
    if (head.x < 0 || head.x >= gridX || head.y < 0 || head.y >= gridY) {
        endGame();
        return;
    }

    // Choca con sí mismo
    if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
        endGame();
        return;
    }

    snake.unshift(head);

    // Come la comida
    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreSpan.textContent = score;
        placeFood();
    } else {
        snake.pop();
    }

    draw();
}

function placeFood() {
    let valid = false;
    while (!valid) {
        food = {
            x: Math.floor(Math.random() * gridX),
            y: Math.floor(Math.random() * gridY)
        };
        valid = !snake.some(s => s.x === food.x && s.y === food.y);
    }
}

function endGame() {
    running = false;
    clearInterval(gameInterval);
    setTimeout(() => {
        alert('¡Fin del juego!\nPuntos: ' + score);
        canvas.style.display = 'none';
        scoreBox.style.display = 'none';
        controls.style.display = 'none';
        menu.style.display = 'block';
    }, 250);
}

// Controles táctiles / menú
startBtn.onclick = function() {
    menu.style.display = 'none';
    canvas.style.display = 'block';
    scoreBox.style.display = 'block';
    controls.style.display = 'flex';
    initGame();
    draw();
    clearInterval(gameInterval);
    gameInterval = setInterval(update, 130);
};

upBtn.onclick = () => setDirection('UP');
downBtn.onclick = () => setDirection('DOWN');
leftBtn.onclick = () => setDirection('LEFT');
rightBtn.onclick = () => setDirection('RIGHT');

// Teclas físicas para pruebas
document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowUp') setDirection('UP');
    if (e.key === 'ArrowDown') setDirection('DOWN');
    if (e.key === 'ArrowLeft') setDirection('LEFT');
    if (e.key === 'ArrowRight') setDirection('RIGHT');
});

function setDirection(dir) {
    if (dir === 'UP' && direction !== 'DOWN') direction = dir;
    if (dir === 'DOWN' && direction !== 'UP') direction = dir;
    if (dir === 'LEFT' && direction !== 'RIGHT') direction = dir;
    if (dir === 'RIGHT' && direction !== 'LEFT') direction = dir;
}

