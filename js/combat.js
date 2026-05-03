// combat.js

class CombatSystem {
    constructor() {
        this.currentEnemy = null;
        this.enemyIndex = -1;
        this.correctAnswersCount = 0;
        this.currentQuestionIndex = 0;
        
        this.maxHp = 3;
        this.currentHp = 3;
        
        // UI Elements
        this.screen = document.getElementById('combat-screen');
        this.playerImg = document.getElementById('combat-player-img');
        this.enemyImg = document.getElementById('combat-enemy-img');
        this.questionText = document.getElementById('question-text');
        this.answerBtns = document.querySelectorAll('.answer-btn');
        this.feedbackText = document.getElementById('combat-feedback');
        
        this.healthText = document.getElementById('health-text');
        this.healthFill = document.getElementById('health-bar-fill');
        
        this.currentHeroId = 1;
        
        this.onCombatWin = null; // Callback when enemy is defeated
        this.onGameWin = null; // Callback when boss is defeated
        this.onGameOver = null; // Callback when HP reaches 0
        
        this.setupEventListeners();
    }

    setupEventListeners() {
        this.answerBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const selectedIndex = parseInt(e.target.dataset.index);
                this.checkAnswer(selectedIndex);
            });
        });
    }
    
    resetHealth() {
        this.currentHp = this.maxHp;
        this.updateHealthUI();
    }
    
    updateHealthUI() {
        this.healthText.textContent = `HP: ${this.currentHp} / ${this.maxHp}`;
        this.healthFill.style.width = `${(this.currentHp / this.maxHp) * 100}%`;
        
        if (this.currentHp <= 1) {
            this.healthFill.style.backgroundColor = '#e74c3c'; // red
        } else if (this.currentHp <= 2) {
            this.healthFill.style.backgroundColor = '#f1c40f'; // yellow
        } else {
            this.healthFill.style.backgroundColor = '#2ecc71'; // green
        }
    }

    startCombat(heroId, enemy, enemyIndex) {
        this.currentEnemy = enemy;
        this.enemyIndex = enemyIndex;
        this.correctAnswersCount = 0;
        this.currentQuestionIndex = 0;
        
        // Shuffle questions
        this.questions = [...enemy.questions].sort(() => 0.5 - Math.random());
        
        this.currentHeroId = heroId;
        
        // Set UI
        this.playerImg.src = `assets/user_hero_${heroId}_idle.png`;
        this.enemyImg.src = enemy.sprite;
        
        this.playerImg.classList.remove('anim-shake');
        this.enemyImg.classList.remove('anim-shake');
        this.feedbackText.classList.add('hidden');
        
        this.updateHealthUI();
        this.enableButtons();
        this.loadQuestion();
    }

    loadQuestion() {
        if (this.currentQuestionIndex >= this.questions.length) {
            // Loop questions if we run out (fallback)
            this.currentQuestionIndex = 0;
        }

        const qData = this.questions[this.currentQuestionIndex];
        this.questionText.textContent = qData.q;
        
        this.answerBtns.forEach((btn, idx) => {
            if (idx < qData.options.length) {
                btn.textContent = qData.options[idx];
                btn.style.display = 'block';
            } else {
                btn.style.display = 'none';
            }
        });
    }

    checkAnswer(selectedIndex) {
        const qData = this.questions[this.currentQuestionIndex];
        this.disableButtons();
        
        if (selectedIndex === qData.correct) {
            // Correct
            this.feedbackText.textContent = "Correct!";
            this.feedbackText.style.color = "#4cd137";
            this.feedbackText.classList.remove('hidden');
            
            // Attack Animation
            this.playSlashAnimation(() => {
                this.correctAnswersCount++;
                
                if (this.correctAnswersCount >= this.currentEnemy.questionsToDefeat) {
                    this.enemyDefeated();
                } else {
                    // Next question
                    this.currentQuestionIndex++;
                    setTimeout(() => {
                        this.feedbackText.classList.add('hidden');
                        this.loadQuestion();
                        this.enableButtons();
                    }, 1000);
                }
            });
            
        } else {
            // Incorrect
            this.feedbackText.textContent = "Wrong! You took damage.";
            this.feedbackText.style.color = "#e84118";
            this.feedbackText.classList.remove('hidden');
            
            this.currentHp--;
            this.updateHealthUI();
            
            // Damage Animation
            this.playerImg.src = `assets/user_hero_${this.currentHeroId}_damage.png`;
            this.playerImg.classList.add('anim-shake');
            
            setTimeout(() => {
                this.playerImg.classList.remove('anim-shake');
                this.playerImg.src = `assets/user_hero_${this.currentHeroId}_idle.png`;
                
                if (this.currentHp <= 0) {
                    this.feedbackText.textContent = "You died...";
                    setTimeout(() => {
                        if (this.onGameOver) this.onGameOver();
                    }, 1000);
                } else {
                    this.feedbackText.classList.add('hidden');
                    this.enableButtons();
                }
            }, 1500);
        }
    }

    playSlashAnimation(callback) {
        // Switch to attack sprite
        this.playerImg.src = `assets/user_hero_${this.currentHeroId}_attack.png`;
        
        setTimeout(() => {
            this.enemyImg.classList.add('anim-shake');
        }, 150); // hit impact timing

        setTimeout(() => {
            // Switch back to idle sprite
            this.playerImg.src = `assets/user_hero_${this.currentHeroId}_idle.png`;
            this.enemyImg.classList.remove('anim-shake');
            if (callback) callback();
        }, 500);
    }

    enemyDefeated() {
        this.feedbackText.textContent = "Enemy Defeated!";
        
        setTimeout(() => {
            if (this.currentEnemy.isBoss) {
                if (this.onGameWin) this.onGameWin();
            } else {
                if (this.onCombatWin) this.onCombatWin(this.enemyIndex);
            }
        }, 1500);
    }

    disableButtons() {
        this.answerBtns.forEach(btn => btn.disabled = true);
    }

    enableButtons() {
        this.answerBtns.forEach(btn => btn.disabled = false);
    }
}

const combatInstance = new CombatSystem();
