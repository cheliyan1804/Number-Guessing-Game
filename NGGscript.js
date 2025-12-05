let secretNumber;
let attempts = 0;

function startGame() {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;

    document.getElementById("attempts").textContent = attempts;
    document.getElementById("message").textContent = "";
    document.getElementById("restart").style.display = "none";
}

function checkGuess() {
    let guess = parseInt(document.getElementById("guess").value);

    if (!guess || guess < 1 || guess > 100) {
        document.getElementById("message").textContent = "Please enter a number between 1 and 100!";
        return;
    }

    attempts++;
    document.getElementById("attempts").textContent = attempts;

    if (guess === secretNumber) {
        document.getElementById("message").textContent = "🎉 Correct! You guessed the number!";
        document.getElementById("restart").style.display = "block";
    }
    else if (guess < secretNumber) {
        document.getElementById("message").textContent = "Too low! Try again.";
    }
    else {
        document.getElementById("message").textContent = "Too high! Try again.";
    }
}

function restartGame() {
    startGame();
}

startGame();
