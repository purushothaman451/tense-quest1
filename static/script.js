// script.js

// 1. RESTRUCTURED DATA: 3 Main Levels, each with 4 Sub-levels
const gameData = {
    1: [ // Beginner (Simple Present/Past)
        { text: "Do you play cricket?", tense: "present" },
        { text: "Did you call me?", tense: "past" },
        { text: "Does she eat breakfast?", tense: "present" },
        { text: "Did they finish the task?", tense: "past" }
    ],
    2: [ // Intermediate (Continuous/Perfect)
        { text: "Are you watching the tutorial?", tense: "present" },
        { text: "Were you coding yesterday?", tense: "past" },
        { text: "Have you seen this movie?", tense: "present" },
        { text: "Had they left before you arrived?", tense: "past" }
    ],
    3: [ // Advanced (Perfect Continuous/Passive)
        { text: "How long have you been working?", tense: "present" },
        { text: "Is the database updated hourly?", tense: "present" },
        { text: "Had you been waiting long?", tense: "past" },
        { text: "Was the error fixed yesterday?", tense: "past" }
    ],
    4: [ 
        { text: "Has the puppy been barking for hours?", tense: "present" },
        { text: "Had the lights gone out before you slept?", tense: "past" },
        { text: "Is the bridge being repaired this week?", tense: "present" },
        { text: "Was the treasure hidden under the sand?", tense: "past" }
    ],
    5: [ 
        { text: "Do you think it is going to rain?", tense: "present" },
        { text: "Hadn't they seen that giant bird before?", tense: "past" },
        { text: "Are these machines operated by hand?", tense: "present" },
        { text: "Were the missing keys found in the car?", tense: "past" }
    ],
    6: [ 
        { text: "Does it feel like the weather is getting colder?", tense: "present" },
        { text: "Was there any milk left in the fridge yesterday?", tense: "past" },
        { text: "Have we been sitting here for more than an hour?", tense: "present" },
        { text: "Did the old clock stop ticking at midnight?", tense: "past" }
    ]

};

// 2. STATE VARIABLES
let currentLevel = 1;
let currentSubIndex = 0; // 0, 1, 2, or 3
let score = 0;
let isMuted = false;

// Create a tracking system for scores to prevent double-scoring
let answeredStatus = {
    1: [false, false, false, false],
    2: [false, false, false, false],
    3: [false, false, false, false],
    4: [false, false, false, false],
    5: [false, false, false, false],
    6: [false, false, false, false]

};

// 3. SELECT ELEMENTS
const card = document.getElementById('question-card');
const scoreDisplay = document.getElementById('score');
const levelDisplay = document.getElementById('level-num');
const subLevelDisplay = document.getElementById('sub-level-num'); // Ensure this ID exists in HTML
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const muteBtn = document.getElementById('mute-btn'); // Ensure this ID exists in HTML
const correctSound = document.getElementById('correct-sound');
const wrongSound = document.getElementById('wrong-sound');
const feedbackDisplay = document.getElementById('feedback-text');
// 4. MUTE LOGIC
muteBtn.addEventListener('click', () => {
    isMuted = !isMuted;
    muteBtn.textContent = isMuted ? "🔈" : "🔊";
});

function playSound(sound) {
    if (!isMuted) {
        sound.currentTime = 0; // Reset sound to start if clicked rapidly
        sound.play();
    }
}

// 5. GAME ENGINE
function updateGame() {
    const currentQuestion = gameData[currentLevel][currentSubIndex];
    card.textContent = currentQuestion.text;
    
    // Update UI Displays
    levelDisplay.textContent = currentLevel;
    if (subLevelDisplay) subLevelDisplay.textContent = currentSubIndex + 1;
    
    // Navigation Button Logic
    // Disable Prev if at Level 1, Sub-level 1
    prevBtn.disabled = (currentLevel === 1 && currentSubIndex === 0);
    
    // Disable Next if at last Level, last Sub-level
    const totalLevels = Object.keys(gameData).length;
    nextBtn.disabled = (currentLevel === totalLevels && currentSubIndex === 3);

    // Reset card visuals based on if it was already answered
    if (answeredStatus[currentLevel][currentSubIndex]) {
        card.style.opacity = "0.5";
        card.style.pointerEvents = "none";
    } else {
        card.style.opacity = "1";
        card.style.pointerEvents = "auto";
    }
}

// 6. DRAG AND DROP
card.addEventListener('dragstart', (e) => {
    e.dataTransfer.setData('text', gameData[currentLevel][currentSubIndex].tense);
});

const zones = document.querySelectorAll('.portal');
zones.forEach(zone => {
    zone.addEventListener('dragover', (e) => e.preventDefault());
    
    zone.addEventListener('drop', (e) => {
        const droppedTense = e.dataTransfer.getData('text');
        const zoneTense = zone.id.split('-')[0];

        if (droppedTense === zoneTense) {
            // Correct Answer Logic
            feedbackDisplay.textContent = "CORRECT!";
            feedbackDisplay.className = "feedback-msg text-correct";
            if (!answeredStatus[currentLevel][currentSubIndex]) {
                score += 10;
                answeredStatus[currentLevel][currentSubIndex] = true;
                scoreDisplay.textContent = score;
            }
            playSound(correctSound);
            card.style.opacity = "0.5";
            card.style.pointerEvents = "none";

            checkGameOver();
        } else {
            // Wrong Answer Logic
             feedbackDisplay.textContent = "WRONG!";
              feedbackDisplay.className = "feedback-msg text-wrong";
            playSound(wrongSound);
        }
    });
});

// 7. NAVIGATION LOGIC (Level & Sub-level jumping)
prevBtn.addEventListener('click', () => {
    if (currentSubIndex > 0) {
        currentSubIndex--;
    } else if (currentLevel > 1) {
        currentLevel--;
        currentSubIndex = 3; // Go to last sub-level of previous level
    }
    updateGame();
});

function checkGameOver() {
//     const totalLevels = Object.keys(gameData).length;
//     const lastSubLevelIndex = 3; // Since we have 4 sub-levels (0, 1, 2, 3)

//     // Check if we are at the very last question
//     if (currentLevel === totalLevels && currentSubIndex === lastSubLevelIndex) {
//         // We use a small timeout so the user sees their last correct answer first
//         setTimeout(() => {
//             showVictoryAlert();
//         }, 500);
//     }
// }
const totalLevels = Object.keys(gameData).length;
    const isLastLevel = currentLevel === totalLevels;
    const isLastQuestion = currentSubIndex === 3;

    // Only show if the user just answered the VERY last question correctly
    if (isLastLevel && isLastQuestion && answeredStatus[currentLevel][currentSubIndex]) {
        setTimeout(() => {
            showVictoryAlert();
        }, 600); // 600ms delay so they can see the "CORRECT!" feedback first
    }
}

function showVictoryAlert() {
    // You can use a standard alert
    alert("🏆 CONGRATULATIONS! 🏆\n\nYou have completed all levels and mastered English Tenses!\nFinal Score: " + score);
    if(confirm("Do you want to start over?")) {
        location.reload();
    }
    // Optional: Reset the game
    // location.reload(); 
}

// UPDATE: Add this check inside your "Next" button click listener
nextBtn.addEventListener('click', () => {
    const totalLevels = Object.keys(gameData).length;

    if (currentSubIndex < 3) {
        currentSubIndex++;
        updateGame();
    } else if (currentLevel < totalLevels) {
        currentLevel++;
        currentSubIndex = 0;
        updateGame();
    // } else {
    //     // This triggers if they click 'Next' on the very last question
    //     showVictoryAlert();
    //
     }
});
// nextBtn.addEventListener('click', () => {
//     if (currentSubIndex < 3) {
//         currentSubIndex++;
//     } else if (gameData[currentLevel + 1]) {
//         currentLevel++;
//         currentSubIndex = 0; // Start at first sub-level of next level
//     }
//     updateGame();
// });

function createStar() {
    const star = document.createElement('div');
    star.className = 'magic-star';
    
    // Randomize size and position
    const size = Math.random() * 20 + 20 + 'px';
    star.style.width = size;
    star.style.height = size;
    star.style.left = Math.random() * 100 + 'vw';
    
    // Randomize speed
    star.style.animationDuration = (Math.random() * 5 + 5) + 's';
    
    document.body.appendChild(star);
    
    // Remove star after it leaves the screen to save memory
    setTimeout(() => {
        star.remove();
    }, 10000);
}

// Create a new star every 2 seconds
setInterval(createStar, 2000);

// Start the game
updateGame();