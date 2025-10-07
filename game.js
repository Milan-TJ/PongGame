const canvas = document.getElementById('pong');
const ctx = canvas.getContext('2d');

const WIDTH = canvas.width;
const HEIGHT = canvas.height;

// Paddle settings
const paddleWidth = 12;
const paddleHeight = 80;
const paddleSpeed = 7;

// Ball settings
const ballSize = 14;
const ballSpeed = 5;

// Game objects
const player = {
    x: 0,
    y: HEIGHT/2 - paddleHeight/2,
    width: paddleWidth,
    height: paddleHeight,
    score: 0
};

const ai = {
    x: WIDTH - paddleWidth,
    y: HEIGHT/2 - paddleHeight/2,
    width: paddleWidth,
    height: paddleHeight,
    score: 0
};

const ball = {
    x: WIDTH/2 - ballSize/2,
    y: HEIGHT/2 - ballSize/2,
    size: ballSize,
    speedX: ballSpeed * (Math.random() > 0.5 ? 1 : -1),
    speedY: ballSpeed * (Math.random() > 0.5 ? 1 : -1)
};

// Reset the ball to the center
function resetBall() {
    ball.x = WIDTH/2 - ballSize/2;
    ball.y = HEIGHT/2 - ballSize/2;
    // Randomize initial direction
    ball.speedX = ballSpeed * (Math.random() > 0.5 ? 1 : -1);
    ball.speedY = ballSpeed * (Math.random() * 2 - 1);
}

// Draw everything
function drawRect(x, y, w, h, color = "#fff") {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
}

function drawCircle(x, y, r, color = "#fff") {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2, false);
    ctx.closePath();
    ctx.fill();
}

function drawText(text, x, y) {
    ctx.fillStyle = "#fff";
    ctx.font = "32px Arial";
    ctx.fillText(text, x, y);
}

function render() {
    // Clear
    drawRect(0, 0, WIDTH, HEIGHT, "#111");

    // Draw net
    for (let i = 0; i < HEIGHT; i += 30) {
        drawRect(WIDTH/2 - 2, i, 4, 20, "#444");
    }

    // Draw paddles and ball
    drawRect(player.x, player.y, player.width, player.height);
    drawRect(ai.x, ai.y, ai.width, ai.height);
    drawCircle(ball.x + ball.size/2, ball.y + ball.size/2, ball.size/2);

    // Draw scores
    drawText(player.score, WIDTH/4, 50);
    drawText(ai.score, WIDTH*3/4, 50);
}

// Collision detection
function collision(paddle, ball) {
    return  ball.x < paddle.x + paddle.width &&
            ball.x + ball.size > paddle.x &&
            ball.y < paddle.y + paddle.height &&
            ball.y + ball.size > paddle.y;
}

// Main update loop
function update() {
    // Move ball
    ball.x += ball.speedX;
    ball.y += ball.speedY;

    // Top and bottom wall collision
    if (ball.y <= 0) {
        ball.y = 0;
        ball.speedY = -ball.speedY;
    } else if (ball.y + ball.size >= HEIGHT) {
        ball.y = HEIGHT - ball.size;
        ball.speedY = -ball.speedY;
    } 

    // Player paddle collision
    if (collision(player, ball)) {
        ball.x = player.x + player.width;
        ball.speedX = -ball.speedX * 1.05; // slightly speed up
        // Add some spin
        let collidePoint = (ball.y + ball.size/2) - (player.y + player.height/2);
        ball.speedY = collidePoint * 0.25;
    }
    // AI paddle collision
    else if (collision(ai, ball)) {
        ball.x = ai.x - ball.size;
        ball.speedX = -ball.speedX * 1.05;
        let collidePoint = (ball.y + ball.size/2) - (ai.y + ai.height/2);
        ball.speedY = collidePoint * 0.25;
    }

    // Left and right wall (score!)
    if (ball.x < 0) {
        ai.score++;
        resetBall();
    } else if (ball.x + ball.size > WIDTH) {
        player.score++;
        resetBall();
    }

    // AI paddle movement (basic)
    let aiCenter = ai.y + ai.height / 2;
    let ballCenter = ball.y + ball.size / 2;
    if (aiCenter < ballCenter - 15) {
        ai.y += paddleSpeed * 0.85;
    } else if (aiCenter > ballCenter + 15) {
        ai.y -= paddleSpeed * 0.85;
    }
    // Clamp AI paddle
    ai.y = Math.max(0, Math.min(HEIGHT - ai.height, ai.y));
}

// Mouse movement for player paddle
canvas.addEventListener('mousemove', function(evt) {
    let rect = canvas.getBoundingClientRect();
    let mouseY = evt.clientY - rect.top;
    player.y = mouseY - player.height / 2;
    // Clamp
    player.y = Math.max(0, Math.min(HEIGHT - player.height, player.y));
});

function gameLoop() {
    update();
    render();
    requestAnimationFrame(gameLoop);
}

// Start the game
gameLoop();