// main.js

document.addEventListener('DOMContentLoaded', () => {
    // Screens
    const menuScreen = document.getElementById('menu-screen');
    const charSelectScreen = document.getElementById('char-select-screen');
    const gameScreen = document.getElementById('game-screen');
    const combatScreen = document.getElementById('combat-screen');
    const winScreen = document.getElementById('win-screen');
    const loseScreen = document.getElementById('lose-screen');

    // Buttons
    const startBtn = document.getElementById('start-btn');
    const restartBtn = document.getElementById('restart-btn');
    const retryBtn = document.getElementById('retry-btn');
    const charCards = document.querySelectorAll('.char-card');

    let selectedHeroId = 1;

    // Utility to switch screens
    function showScreen(screenElement) {
        document.querySelectorAll('.screen').forEach(s => {
            s.classList.remove('active');
            s.classList.add('hidden');
        });
        screenElement.classList.remove('hidden');
        screenElement.classList.add('active');
    }

    // Event Listeners
    startBtn.addEventListener('click', () => {
        showScreen(charSelectScreen);
    });

    charCards.forEach(card => {
        card.addEventListener('click', (e) => {
            selectedHeroId = parseInt(e.currentTarget.dataset.hero);
            startGame();
        });
    });

    restartBtn.addEventListener('click', () => {
        showScreen(menuScreen);
    });

    retryBtn.addEventListener('click', () => {
        showScreen(menuScreen);
    });

    // Game Flow
    function startGame() {
        showScreen(gameScreen);
        combatInstance.resetHealth(); // Reset HP to 3 when game starts
        gameInstance.init(selectedHeroId);
    }

    // Connect Game to Combat
    gameInstance.onCombatTrigger = (enemy, enemyIndex) => {
        showScreen(combatScreen);
        combatInstance.startCombat(selectedHeroId, enemy, enemyIndex);
    };

    // Connect Combat to Game
    combatInstance.onCombatWin = (enemyIndex) => {
        gameInstance.defeatEnemy(enemyIndex);
        showScreen(gameScreen);
    };

    combatInstance.onGameWin = () => {
        gameInstance.stopLoop();
        showScreen(winScreen);
    };

    combatInstance.onGameOver = () => {
        gameInstance.stopLoop();
        showScreen(loseScreen);
    };
});
