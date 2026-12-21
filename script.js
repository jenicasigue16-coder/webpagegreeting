function showGreeting() {
    let name = document.getElementById("nameInput").value.trim();
    let resultArea = document.getElementById("greetingResult");
    
    if (name === "") {
        resultArea.textContent = "⚠️ Please enter your name first!";
        resultArea.style.color = "#e53e3e";
    } else {
        resultArea.textContent = "👋 Hello, " + name + "! Nice to meet you!";
        resultArea.style.color = "#38a169";
    }
}

// ✅ This line removes the "declared but never read" warning
window.showGreeting = showGreeting;
