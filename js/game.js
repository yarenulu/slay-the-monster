// game.js

class Game {
    constructor() {
        this.canvas = document.getElementById('game-canvas');
        this.ctx = this.canvas.getContext('2d');
        
        this.player = {
            x: 50,
            y: 200,
            width: 64,
            height: 64,
            speed: 5,
            sprite: new Image(),
            heroId: 1
        };

        this.enemies = [];
        this.keys = {};
        this.cameraX = 0;
        this.animationFrameId = null;
        this.bgImage = new Image();
        this.bgImage.src = 'assets/user_bg_forest.jpg';
        
        this.onCombatTrigger = null; // Callback for when combat starts
        this.isPaused = false;
        
        this.setupInputs();
    }

    init(heroId) {
        this.player.heroId = heroId;
        this.player.sprite.src = `assets/user_hero_${heroId}_idle.png`;
        this.player.x = 50;
        this.cameraX = 0;
        this.isPaused = false;
        
        // Spawn enemies with long distances between them
        this.enemies = gameData.enemies.map((enemyData, index) => {
            const enemyImg = new Image();
            enemyImg.src = enemyData.sprite;
            return {
                ...enemyData,
                x: 1000 + (index * 1200), // Distance between enemies
                y: 200,
                width: 64,
                height: 64,
                spriteImg: enemyImg,
                defeated: false
            };
        });

        this.startLoop();
    }

    setupInputs() {
        window.addEventListener('keydown', (e) => {
            this.keys[e.code] = true;
        });
        window.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
        });
    }

    update() {
        if (this.isPaused) return;

        let isMoving = false;

        // Movement
        if (this.keys['ArrowRight'] || this.keys['KeyD']) {
            this.player.x += this.player.speed;
            isMoving = true;
        }
        if (this.keys['ArrowLeft'] || this.keys['KeyA']) {
            this.player.x -= this.player.speed;
            isMoving = true;
        }

        // Animation
        if (isMoving) {
            this.player.frameCount = (this.player.frameCount || 0) + 1;
            if (this.player.frameCount > 10) {
                this.player.sprite.src = `assets/user_hero_${this.player.heroId}_walk.png`;
            } else {
                this.player.sprite.src = `assets/user_hero_${this.player.heroId}_idle.png`;
            }
            if (this.player.frameCount > 20) this.player.frameCount = 0;
        } else {
            this.player.sprite.src = `assets/user_hero_${this.player.heroId}_idle.png`;
            this.player.frameCount = 0;
        }

        // Camera follow
        this.cameraX = this.player.x - 200;
        if (this.cameraX < 0) this.cameraX = 0;

        // Collision detection
        for (let i = 0; i < this.enemies.length; i++) {
            let enemy = this.enemies[i];
            if (!enemy.defeated) {
                // Simple AABB collision
                if (this.player.x < enemy.x + enemy.width &&
                    this.player.x + this.player.width > enemy.x &&
                    this.player.y < enemy.y + enemy.height &&
                    this.player.y + this.player.height > enemy.y) {
                    
                    // Trigger Combat
                    this.isPaused = true;
                    if (this.onCombatTrigger) {
                        this.onCombatTrigger(enemy, i);
                    }
                }
            }
        }
    }

    draw() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw parallax background (simple scrolling)
        if (this.bgImage.complete) {
            let bgX = -(this.cameraX * 0.5) % this.canvas.width;
            this.ctx.drawImage(this.bgImage, bgX, 0, this.canvas.width, this.canvas.height);
            this.ctx.drawImage(this.bgImage, bgX + this.canvas.width, 0, this.canvas.width, this.canvas.height);
        }

        this.ctx.save();
        this.ctx.translate(-this.cameraX, 0);

        // Draw enemies
        this.enemies.forEach(enemy => {
            if (!enemy.defeated && enemy.spriteImg.complete) {
                this.ctx.drawImage(enemy.spriteImg, enemy.x, enemy.y, 128, 128); // drawn larger for visibility
            }
        });

        // Draw player
        if (this.player.sprite.complete) {
            this.ctx.drawImage(this.player.sprite, this.player.x, this.player.y, 128, 128);
        }

        this.ctx.restore();
    }

    loop() {
        this.update();
        this.draw();
        this.animationFrameId = requestAnimationFrame(() => this.loop());
    }

    startLoop() {
        if (!this.animationFrameId) {
            this.loop();
        }
    }

    stopLoop() {
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
            this.animationFrameId = null;
        }
    }

    defeatEnemy(index) {
        this.enemies[index].defeated = true;
        this.isPaused = false;
    }
}

// Global instance
const gameInstance = new Game();
