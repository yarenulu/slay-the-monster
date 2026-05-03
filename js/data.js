// data.js

const gameData = {
    enemies: [
        {
            id: 1,
            name: "Slime",
            sprite: "assets/user_enemy_1.png",
            questionsToDefeat: 5,
            questions: [
                { q: "Which word is a synonym for 'happy'?", options: ["Sad", "Joyful", "Angry", "Tired"], correct: 1 },
                { q: "Choose the correct spelling:", options: ["Definitly", "Defenitely", "Definitely", "Definately"], correct: 2 },
                { q: "The opposite of 'Fast' is:", options: ["Quick", "Slow", "Rapid", "Speedy"], correct: 1 },
                { q: "What is the plural of 'Child'?", options: ["Childs", "Children", "Childrens", "Childes"], correct: 1 },
                { q: "Fill in the blank: I ___ to the park yesterday.", options: ["go", "goes", "went", "gone"], correct: 2 },
                { q: "Which of these is a color?", options: ["Apple", "Blue", "Car", "Dog"], correct: 1 }
            ]
        },
        {
            id: 2,
            name: "Goblin",
            sprite: "assets/user_enemy_2.png",
            questionsToDefeat: 5,
            questions: [
                { q: "What is the past tense of 'run'?", options: ["Runned", "Ran", "Running", "Rans"], correct: 1 },
                { q: "Fill in the blank: She ___ to the store every day.", options: ["go", "goes", "going", "gone"], correct: 1 },
                { q: "Which word is an adjective?", options: ["Quickly", "Beautiful", "Dog", "Run"], correct: 1 },
                { q: "Choose the correct article: ___ apple a day.", options: ["A", "An", "The", "None"], correct: 1 },
                { q: "What is the opposite of 'Hot'?", options: ["Warm", "Boiling", "Cold", "Sunny"], correct: 2 },
                { q: "They ___ playing football now.", options: ["is", "are", "am", "be"], correct: 1 }
            ]
        },
        {
            id: 3,
            name: "Skeleton",
            sprite: "assets/user_enemy_3.png",
            questionsToDefeat: 5,
            questions: [
                { q: "Which is a noun?", options: ["Quickly", "Beautiful", "Dog", "Run"], correct: 2 },
                { q: "The cat jumped ___ the wall.", options: ["over", "in", "through", "under"], correct: 0 },
                { q: "I have ___ friends.", options: ["much", "many", "a lot", "any"], correct: 1 },
                { q: "He is taller ___ his brother.", options: ["then", "than", "that", "this"], correct: 1 },
                { q: "Choose the synonym for 'Angry':", options: ["Mad", "Glad", "Sad", "Calm"], correct: 0 },
                { q: "Where ___ you from?", options: ["is", "are", "do", "does"], correct: 1 }
            ]
        },
        {
            id: 4,
            name: "Boss Dragon",
            sprite: "assets/user_boss.png",
            questionsToDefeat: 10,
            isBoss: true,
            questions: [
                { q: "What does the idiom 'break a leg' mean?", options: ["Get hurt", "Good luck", "Dance well", "Stop walking"], correct: 1 },
                { q: "Which sentence is grammatically correct?", options: ["I seen him yesterday.", "I saw him yesterday.", "I have saw him yesterday.", "I see him yesterday."], correct: 1 },
                { q: "Choose the antonym for 'Expand':", options: ["Grow", "Shrink", "Build", "Create"], correct: 1 },
                { q: "If I ___ rich, I would buy a castle.", options: ["am", "was", "were", "be"], correct: 2 },
                { q: "He is the man ___ stole my car.", options: ["which", "who", "whom", "whose"], correct: 1 },
                { q: "She has been working here ___ 2010.", options: ["for", "since", "in", "at"], correct: 1 },
                { q: "I look forward to ___ you.", options: ["see", "seeing", "saw", "seen"], correct: 1 },
                { q: "What is a synonym for 'Abundant'?", options: ["Scarce", "Plentiful", "Rare", "Empty"], correct: 1 },
                { q: "By the time we arrived, the train ___.", options: ["left", "has left", "had left", "was leaving"], correct: 2 },
                { q: "Hardly had I arrived ___ it started to rain.", options: ["than", "when", "then", "that"], correct: 1 },
                { q: "To 'spill the beans' means to:", options: ["Drop food", "Reveal a secret", "Cook a meal", "Make a mess"], correct: 1 }
            ]
        }
    ]
};
