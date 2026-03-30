/**
 * 贪吃蛇 - 移动版
 * Snake Game Mobile - JavaScript
 */

// ===== 游戏配置 =====
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const gridSize = 20;
let tileCountX, tileCountY;

// 颜色配置
const colors = {
    snakeHead: '#00ff88',
    snakeBody: '#00cc6a',
    food: '#ff4757',
    bonusFood: '#ffd700',
    grid: '#1a1a1a'
};

// ===== 游戏状态 =====
let snake = [];
let food = {};
let direction = { x: 1, y: 0 };
let nextDirection = { x: 1, y: 0 };
let score = 0;
let lives = 3;
let level = 1;
let gameLoop = null;
let gameSpeed = 150;
let isGameRunning = false;
let isPaused = false;
let isBoosting = false;

// 设置
let settings = {
    vibration: true,
    buttons: true,
    sensitivity: 50
};

// ===== 初始化 =====
function init() {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    initGame();
    draw();
    setupEventListeners();
}

// 调整画布大小
function resizeCanvas() {
    const wrapper = document.querySelector('.game-wrapper');
    canvas.width = wrapper.clientWidth;
    canvas.height = wrapper.clientHeight;
    updateGridCount();
}

function updateGridCount() {
    tileCountX = Math.floor(canvas.width / gridSize);
    tileCountY = Math.floor(canvas.height / gridSize);
}

// 初始化游戏
function initGame() {
    updateGridCount();
    const startX = Math.floor(tileCountX / 2);
    const startY = Math.floor(tileCountY / 2);
    snake = [
        { x: startX, y: startY },
        { x: startX - 1, y: startY },
        { x: startX - 2, y: startY }
    ];
    direction = { x: 1, y: 0 };
    nextDirection = { x: 1, y: 0 };
    spawnFood();
    updateUI();
}

// 生成食物
function spawnFood() {
    do {
        food = {
            x: Math.floor(Math.random() * tileCountX),
            y: Math.floor(Math.random() * tileCountY),
            type: Math.random() > 0.85 ? 'bonus' : 'normal'
        };
    } while (snake.some(segment => segment.x === food.x && segment.y === food.y));
}

// ===== 游戏主循环 =====
function update() {
    if (isPaused) return;

    direction = { ...nextDirection };

    const head = { 
        x: snake[0].x + direction.x, 
        y: snake[0].y + direction.y 
    };

    // 碰撞检测 - 撞墙
    if (head.x < 0 || head.x >= tileCountX || head.y < 0 || head.y >= tileCountY) {
        vibrate([100, 50, 100]);
        loseLife();
        return;
    }

    // 碰撞检测 - 撞自己
    if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
        vibrate([100, 50, 100]);
        loseLife();
        return;
    }

    snake.unshift(head);

    // 检查是否吃到食物
    if (head.x === food.x && head.y === food.y) {
        const points = food.type === 'bonus' ? 30 : 10;
        score += points;
        vibrate(30);
        
        showScorePopup(head.x * gridSize + gridSize/2, head.y * gridSize, points);
        
        // 升级
        const newLevel = Math.floor(score / 50) + 1;
        if (newLevel > level) {
            level = newLevel;
            gameSpeed = Math.max(60, 150 - (level - 1) * 8);
            clearInterval(gameLoop);
            gameLoop = setInterval(update, isBoosting ? gameSpeed / 2 : gameSpeed);
        }
        
        spawnFood();
    } else {
        snake.pop();
    }

    draw();
    updateUI();
}

// 失去生命
function loseLife() {
    lives--;
    updateUI();
    
    if (lives <= 0) {
        gameOver();
    } else {
        // 重置蛇的位置
        const startX = Math.floor(tileCountX / 2);
        const startY = Math.floor(tileCountY / 2);
        snake = [
            { x: startX, y: startY },
            { x: startX - 1, y: startY },
            { x: startX - 2, y: startY }
        ];
        direction = { x: 1, y: 0 };
        nextDirection = { x: 1, y: 0 };
        
        isPaused = true;
        setTimeout(() => {
            isPaused = false;
        }, 600);
    }
}

// 加速功能
function startBoost() {
    if (!isGameRunning || isPaused || isBoosting) return;
    isBoosting = true;
    clearInterval(gameLoop);
    gameLoop = setInterval(update, gameSpeed / 2);
    document.getElementById('boostBtn').style.transform = 'scale(0.9)';
    vibrate(20);
}

function stopBoost() {
    if (!isBoosting) return;
    isBoosting = false;
    clearInterval(gameLoop);
    gameLoop = setInterval(update, gameSpeed);
    document.getElementById('boostBtn').style.transform = 'scale(1)';
}

// ===== 绘制 =====
function draw() {
    // 清空画布
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 绘制网格
    ctx.strokeStyle = colors.grid;
    ctx.lineWidth = 0.5;
    for (let x = 0; x <= tileCountX; x++) {
        ctx.beginPath();
        ctx.moveTo(x * gridSize, 0);
        ctx.lineTo(x * gridSize, canvas.height);
        ctx.stroke();
    }
    for (let y = 0; y <= tileCountY; y++) {
        ctx.beginPath();
        ctx.moveTo(0, y * gridSize);
        ctx.lineTo(canvas.width, y * gridSize);
        ctx.stroke();
    }

    // 绘制食物
    const foodX = food.x * gridSize + gridSize / 2;
    const foodY = food.y * gridSize + gridSize / 2;
    
    // 食物发光效果
    const gradient = ctx.createRadialGradient(foodX, foodY, 0, foodX, foodY, gridSize);
    gradient.addColorStop(0, food.type === 'bonus' ? '#ffd700' : '#ff6b81');
    gradient.addColorStop(1, 'transparent');
    ctx.fillStyle = gradient;
    ctx.fillRect(food.x * gridSize - 5, food.y * gridSize - 5, gridSize + 10, gridSize + 10);
    
    // 食物本体
    ctx.fillStyle = food.type === 'bonus' ? colors.bonusFood : colors.food;
    ctx.beginPath();
    ctx.arc(foodX, foodY, food.type === 'bonus' ? 8 : 6, 0, Math.PI * 2);
    ctx.fill();

    // 绘制蛇
    snake.forEach((segment, index) => {
        const x = segment.x * gridSize;
        const y = segment.y * gridSize;
        
        if (index === 0) {
            ctx.fillStyle = colors.snakeHead;
            ctx.shadowColor = colors.snakeHead;
            ctx.shadowBlur = 10;
        } else {
            const alpha = 1 - (index / snake.length) * 0.5;
            ctx.fillStyle = `rgba(0, 204, 106, ${alpha})`;
            ctx.shadowBlur = 0;
        }
        
        roundRect(ctx, x + 1, y + 1, gridSize - 2, gridSize - 2, 5);
        ctx.fill();
        
        // 绘制眼睛（只在头部）
        if (index === 0) {
            ctx.fillStyle = '#fff';
            ctx.shadowBlur = 0;
            const eyeSize = 3;
            const eyeOffset = 5;
            
            let leftEyeX = x + eyeOffset, leftEyeY = y + eyeOffset;
            let rightEyeX = x + gridSize - eyeOffset - eyeSize, rightEyeY = y + eyeOffset;
            
            if (direction.x === 1) {
                leftEyeX = rightEyeX = x + gridSize - eyeOffset - eyeSize * 2;
                leftEyeY = y + eyeOffset;
                rightEyeY = y + gridSize - eyeOffset - eyeSize;
            } else if (direction.x === -1) {
                leftEyeX = rightEyeX = x + eyeOffset;
                leftEyeY = y + eyeOffset;
                rightEyeY = y + gridSize - eyeOffset - eyeSize;
            } else if (direction.y === -1) {
                leftEyeX = x + eyeOffset;
                rightEyeX = x + gridSize - eyeOffset - eyeSize;
                leftEyeY = rightEyeY = y + eyeOffset;
            } else if (direction.y === 1) {
                leftEyeX = x + eyeOffset;
                rightEyeX = x + gridSize - eyeOffset - eyeSize;
                leftEyeY = rightEyeY = y + gridSize - eyeOffset - eyeSize * 2;
            }
            
            ctx.fillRect(leftEyeX, leftEyeY, eyeSize, eyeSize);
            ctx.fillRect(rightEyeX, rightEyeY, eyeSize, eyeSize);
        }
    });
    
    ctx.shadowBlur = 0;
}

// 绘制圆角矩形
function roundRect(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
}

// 显示得分弹出动画
function showScorePopup(x, y, points) {
    const popup = document.createElement('div');
    popup.className = 'score-popup';
    popup.textContent = `+${points}`;
    popup.style.left = `${x}px`;
    popup.style.top = `${y}px`;
    document.querySelector('.game-wrapper').appendChild(popup);
    setTimeout(() => popup.remove(), 800);
}

// ===== UI 更新 =====
function updateUI() {
    document.getElementById('score').textContent = score;
    document.getElementById('length').textContent = snake.length;
    document.getElementById('level').textContent = level;
    
    const livesDisplay = document.getElementById('livesDisplay');
    livesDisplay.innerHTML = '';
    for (let i = 0; i < 3; i++) {
        const life = document.createElement('span');
        life.className = 'life';
        if (i >= lives) life.classList.add('lost');
        life.textContent = '❤️';
        livesDisplay.appendChild(life);
    }
}

// ===== 游戏控制 =====
function startGame() {
    document.getElementById('startOverlay').classList.add('hidden');
    document.getElementById('settingsOverlay').classList.add('hidden');
    score = 0;
    lives = 3;
    level = 1;
    gameSpeed = 150;
    isGameRunning = true;
    isPaused = false;
    initGame();
    gameLoop = setInterval(update, gameSpeed);
}

function restartGame() {
    document.getElementById('gameOverOverlay').classList.add('hidden');
    startGame();
}

function showMenu() {
    document.getElementById('gameOverOverlay').classList.add('hidden');
    document.getElementById('startOverlay').classList.remove('hidden');
}

function gameOver() {
    isGameRunning = false;
    clearInterval(gameLoop);
    stopBoost();
    document.getElementById('finalScore').textContent = score;
    document.getElementById('finalLength').textContent = snake.length;
    document.getElementById('finalLevel').textContent = level;
    document.getElementById('gameOverOverlay').classList.remove('hidden');
}

function togglePause() {
    if (!isGameRunning) return;
    isPaused = !isPaused;
    const pauseOverlay = document.getElementById('pauseOverlay');
    pauseOverlay.classList.toggle('visible', isPaused);
    vibrate(20);
}

// 设置方向
function setDirection(dir) {
    if (!isGameRunning || isPaused) return;
    
    vibrate(15);
    
    switch(dir) {
        case 'up':
            if (direction.y === 0) nextDirection = { x: 0, y: -1 };
            break;
        case 'down':
            if (direction.y === 0) nextDirection = { x: 0, y: 1 };
            break;
        case 'left':
            if (direction.x === 0) nextDirection = { x: -1, y: 0 };
            break;
        case 'right':
            if (direction.x === 0) nextDirection = { x: 1, y: 0 };
            break;
    }
}

// ===== 振动反馈 =====
function vibrate(pattern) {
    if (settings.vibration && navigator.vibrate) {
        navigator.vibrate(pattern);
        showVibrationIndicator();
    }
}

function showVibrationIndicator() {
    const indicator = document.getElementById('vibIndicator');
    indicator.classList.add('show');
    setTimeout(() => indicator.classList.remove('show'), 200);
}

// ===== 设置 =====
function showSettings() {
    document.getElementById('settingsOverlay').classList.remove('hidden');
}

function closeSettings() {
    settings.sensitivity = document.getElementById('sensitivity').value;
    document.getElementById('settingsOverlay').classList.add('hidden');
}

function toggleSetting(key) {
    settings[key] = !settings[key];
    document.getElementById(key + 'Toggle').classList.toggle('active', settings[key]);
    
    if (key === 'buttons') {
        document.getElementById('controlsArea').style.display = settings.buttons ? 'flex' : 'none';
    }
}

// ===== 事件监听 =====
function setupEventListeners() {
    // 方向按钮
    document.querySelectorAll('.d-btn').forEach(btn => {
        btn.addEventListener('touchstart', (e) => {
            e.preventDefault();
            btn.classList.add('active');
            setDirection(btn.dataset.dir);
        });
        btn.addEventListener('touchend', (e) => {
            e.preventDefault();
            btn.classList.remove('active');
        });
        btn.addEventListener('mousedown', (e) => {
            btn.classList.add('active');
            setDirection(btn.dataset.dir);
        });
        btn.addEventListener('mouseup', () => btn.classList.remove('active'));
        btn.addEventListener('mouseleave', () => btn.classList.remove('active'));
    });

    // 触摸滑动控制
    let touchStartX = 0;
    let touchStartY = 0;
    let touchStartTime = 0;

    canvas.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchStartTime = Date.now();
    }, { passive: true });

    canvas.addEventListener('touchend', (e) => {
        if (!isGameRunning || isPaused) return;
        
        const touchEndX = e.changedTouches[0].clientX;
        const touchEndY = e.changedTouches[0].clientY;
        const touchDuration = Date.now() - touchStartTime;
        
        if (touchDuration > 500) return;
        
        const dx = touchEndX - touchStartX;
        const dy = touchEndY - touchStartY;
        const minSwipe = parseInt(settings.sensitivity);
        
        if (Math.abs(dx) < minSwipe && Math.abs(dy) < minSwipe) return;
        
        if (Math.abs(dx) > Math.abs(dy)) {
            if (dx > minSwipe && direction.x === 0) nextDirection = { x: 1, y: 0 };
            else if (dx < -minSwipe && direction.x === 0) nextDirection = { x: -1, y: 0 };
        } else {
            if (dy > minSwipe && direction.y === 0) nextDirection = { x: 0, y: 1 };
            else if (dy < -minSwipe && direction.y === 0) nextDirection = { x: 0, y: -1 };
        }
        
        vibrate(10);
    }, { passive: true });

    // 防止默认触摸行为
    document.addEventListener('touchmove', (e) => {
        if (e.target.closest('.game-wrapper') || e.target.closest('.d-pad')) {
            e.preventDefault();
        }
    }, { passive: false });
}

// 启动游戏
document.addEventListener('DOMContentLoaded', init);
