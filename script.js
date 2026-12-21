let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {
    let guess = Number(document.getElementById("userGuess").value);
    let resultBox = document.getElementById("resultBox");
    attempts++;
    document.getElementById("attempts").textContent = attempts;

    if (guess === secretNumber) {
        resultBox.textContent = "🎉 Congratulations! You got it!";
        resultBox.style.background = "#d4edda";
        resultBox.style.color = "#155724";
    } else if (guess > secretNumber) {
        resultBox.textContent = "📉 Too high! Try a smaller number.";
        resultBox.style.background = "#fff3cd";
        resultBox.style.color = "#856404";
    } else {
        resultBox.textContent = "📈 Too low! Try a bigger number.";
        resultBox.style.background = "#fff3cd";
        resultBox.style.color = "#856404";
    }
}  

function resetGame() {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    document.getElementById("attempts").textContent = attempts;
    document.getElementById("userGuess").value = "";
    document.getElementById("resultBox").textContent = "";
}

window.checkGuess = checkGuess;
window.resetGame = resetGame;
