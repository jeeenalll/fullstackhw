(() => {
  console.log("🎮 Guess The Number Game Started!");

  const secretNumber = Math.floor(Math.random() * 100) + 1;
  let attempts = 0;

  function showMessage(msg) {
    console.log("📢 " + msg);
  }

  let checkGuess = function (guess) {
    attempts++;

    if (guess > secretNumber) {
      showMessage("Too High! 📈 Try again.");
    } else if (guess < secretNumber) {
      showMessage("Too Low! 📉 Try again.");
    } else {
      showMessage(
        `🎉 Correct! The number was ${secretNumber}.\n✅ Attempts: ${attempts}`
      );
      restartGame();
    }
  };

  let restartGame = () => {
    showMessage("Game Over! Refresh page to play again 🔄");
  };

  function startGame() {
    showMessage("Guess a number between 1 and 100");

    while (true) {
      let userInput = prompt("Enter your guess:");

      if (userInput === null) {
        showMessage("Game exited 🚪");
        break;
      }

      let guess = Number(userInput);

      if (isNaN(guess) || guess < 1 || guess > 100) {
        showMessage("❌ Please enter a valid number (1–100)");
        continue;
      }

      checkGuess(guess);

      if (guess === secretNumber) break;
    }
  }

  startGame();
})();
