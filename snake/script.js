class SnakeGame {
    constructor() {
        this.boardSize = 20;
        this.gameBoard = document.getElementById('gameBoard');
        this.scoreElement = document.getElementById('score');
        this.gameOverElement = document.getElementById('gameOver');
        this.finalScoreElement = document.getElementById('finalScore');
        this.restartBtn = document.getElementById('restartBtn');
        this.musicToggleBtn = document.getElementById('musicToggle');
        
        // Game state
        this.snake = [{ x: 10, y: 10 }];
        this.direction = { x: 0, y: 0 };
        this.food = { x: 15, y: 15 };
        this.score = 0;
        this.gameRunning = false;
        this.gameStarted = false;
        
        // Audio setup
        this.audio = new Audio("Tell-Me-Talwiinder.mp3");
        this.audio.loop = true;
        this.audio.volume = 0.5;
        this.musicPlaying = false;
        
        this.init();
    }
    
    init() {
        this.createBoard();
        this.bindEvents();
        this.render();
    }
    
    createBoard() {
        this.gameBoard.innerHTML = '';
        for (let i = 0; i < this.boardSize * this.boardSize; i++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            this.gameBoard.appendChild(cell);
        }
    }
    
    bindEvents() {
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
        this.restartBtn.addEventListener('click', () => this.restartGame());
        this.musicToggleBtn.addEventListener('click', () => this.toggleMusic());
        
        // Allow user interaction to enable audio
        document.addEventListener('click', () => {
            if (!this.gameStarted) {
                this.startGame();
            }
        }, { once: true });
    }
    
    handleKeyPress(e) {
        if (!this.gameRunning && !this.gameStarted) {
            this.startGame();
        }
        
        if (!this.gameRunning) return;
        
        const key = e.key.toLowerCase();
        
        // Prevent reverse direction
        switch (key) {
            case 'arrowup':
            case 'w':
                if (this.direction.y !== 1) {
                    this.direction = { x: 0, y: -1 };
                }
                break;
            case 'arrowdown':
            case 's':
                if (this.direction.y !== -1) {
                    this.direction = { x: 0, y: 1 };
                }
                break;
            case 'arrowleft':
            case 'a':
                if (this.direction.x !== 1) {
                    this.direction = { x: -1, y: 0 };
                }
                break;
            case 'arrowright':
            case 'd':
                if (this.direction.x !== -1) {
                    this.direction = { x: 1, y: 0 };
                }
                break;
        }
        e.preventDefault();
    }
    
    startGame() {
        this.gameRunning = true;
        this.gameStarted = true;
        this.direction = { x: 1, y: 0 }; // Start moving right
        
        // Start background music
        this.audio.currentTime = 0;
        this.audio.play().catch(e => console.log('Audio play failed:', e));
        this.musicPlaying = true;
        this.updateMusicButton();
        
        this.gameLoop();
    }
    
    gameLoop() {
        if (!this.gameRunning) return;
        
        this.update();
        this.render();
        
        setTimeout(() => this.gameLoop(), 150);
    }
    
    update() {
        // Move snake head
        const head = { ...this.snake[0] };
        head.x += this.direction.x;
        head.y += this.direction.y;
        
        // Check wall collision
        if (head.x < 0 || head.x >= this.boardSize || 
            head.y < 0 || head.y >= this.boardSize) {
            this.gameOver();
            return;
        }
        
        // Check self collision
        if (this.snake.some(segment => segment.x === head.x && segment.y === head.y)) {
            this.gameOver();
            return;
        }
        
        this.snake.unshift(head);
        
        // Check food collision
        if (head.x === this.food.x && head.y === this.food.y) {
            this.score++;
            this.scoreElement.textContent = this.score;
            this.generateFood();
            
            // Restart music from beginning when eating food (only if music is playing)
            if (this.musicPlaying) {
                this.audio.currentTime = 0;
                this.audio.play().catch(e => console.log('Audio play failed:', e));
            }
        } else {
            this.snake.pop();
        }
    }
    
    generateFood() {
        do {
            this.food = {
                x: Math.floor(Math.random() * this.boardSize),
                y: Math.floor(Math.random() * this.boardSize)
            };
        } while (this.snake.some(segment => 
            segment.x === this.food.x && segment.y === this.food.y
        ));
    }
    
    render() {
        const cells = this.gameBoard.querySelectorAll('.cell');
        
        // Clear all cells
        cells.forEach(cell => {
            cell.classList.remove('snake', 'food');
        });
        
        // Render snake
        this.snake.forEach(segment => {
            const index = segment.y * this.boardSize + segment.x;
            if (cells[index]) {
                cells[index].classList.add('snake');
            }
        });
        
        // Render food
        const foodIndex = this.food.y * this.boardSize + this.food.x;
        if (cells[foodIndex]) {
            cells[foodIndex].classList.add('food');
        }
    }
    
    gameOver() {
        this.gameRunning = false;
        this.audio.pause();
        this.finalScoreElement.textContent = this.score;
        this.gameOverElement.classList.add('show');
    }
    
    toggleMusic() {
        if (this.musicPlaying) {
            this.audio.pause();
            this.musicPlaying = false;
        } else {
            this.audio.play().catch(e => console.log('Audio play failed:', e));
            this.musicPlaying = true;
        }
        this.updateMusicButton();
    }
    
    updateMusicButton() {
        if (this.musicPlaying) {
            this.musicToggleBtn.textContent = '🔊 Pause Music';
        } else {
            this.musicToggleBtn.textContent = '🔇 Play Music';
        }
    }
    
    restartGame() {
        // Reset game state
        this.snake = [{ x: 10, y: 10 }];
        this.direction = { x: 0, y: 0 };
        this.food = { x: 15, y: 15 };
        this.score = 0;
        this.gameRunning = false;
        this.gameStarted = false;
        
        // Update UI
        this.scoreElement.textContent = '0';
        this.gameOverElement.classList.remove('show');
        
        // Restart music from beginning
        this.audio.currentTime = 0;
        this.audio.play().catch(e => console.log('Audio play failed:', e));
        this.musicPlaying = true;
        this.updateMusicButton();
        
        this.render();
        this.startGame();
    }
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
    new SnakeGame();
});