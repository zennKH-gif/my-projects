// ===== PART 1: Game State Object =====
const game = {
    secretNumber: Math.floor(Math.random() * 10) + 1,
    attempts: 0,
    maxAttempts: 5,
    guessHistory: [],
    isOver: false
};

console.log("=== Guess-the-Number Game (1 to 10) ===");
console.log(`You have ${game.maxAttempts} attempts. Type makeGuess(number) in the Console!`);

// ===== PART 2: Guess Checker Function =====
function makeGuess(guess) {
    if (game.isOver) {
        console.log("Game is already over! Refresh the page (F5) to play again.");
        return;
    }

    game.attempts++;
    game.guessHistory.push(guess);

    if (guess === game.secretNumber) {
        console.log(`🎉 Correct! ${guess} is the secret number! You won in ${game.attempts} attempt(s).`);
        console.log("Your guesses:", game.guessHistory.join(", "));
        game.isOver = true;
    } else if (game.attempts >= game.maxAttempts) {
        console.log(`❌ Out of attempts! The secret number was ${game.secretNumber}.`);
        console.log("Your guesses:", game.guessHistory.join(", "));
        game.isOver = true;
    } else if (guess < game.secretNumber) {
        console.log(`📉 Too low! (${game.maxAttempts - game.attempts} attempts left)`);
    } else {
        console.log(`📈 Too high! (${game.maxAttempts - game.attempts} attempts left)`);
    }
}

// ===== PART 3 (BONUS): Reset Game Function =====
function resetGame() {
    game.secretNumber = Math.floor(Math.random() * 10) + 1;
    game.attempts = 0;
    game.guessHistory = [];
    game.isOver = false;
    console.log("🔄 New game started! Guess a number from 1 to 10 using makeGuess(number).");
}