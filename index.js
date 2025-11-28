const buttons = document.querySelectorAll(".choice");
const Player = document.getElementById("Player");
const Computer = document.getElementById("Computer");
const Result = document.getElementById("Result");
const colour=document.getElementById("ALL");

const choices = ["Rock", "Paper", "Scissors"];

// Add click event to each button
buttons.forEach((btn, i) => {
    btn.addEventListener("click", () => {
        
        const playerChoice = choices[i];
        const computerChoice = choices[Math.floor(Math.random() * 3)];

        // Display choices
        Player.textContent = `Player : ${playerChoice}`;
        Computer.textContent = `Computer : ${computerChoice}`;

        // Decide winner
        let result = "";

        if (playerChoice === computerChoice) {
            result = "Match Draw!";
        } 
        else if (
            (playerChoice === "Rock" && computerChoice === "Scissors") ||
            (playerChoice === "Paper" && computerChoice === "Rock") ||
            (playerChoice === "Scissors" && computerChoice === "Paper")
        ) {
            result = "You Win! 🎉";
            colour.style.backgroundColor="Green";
            
        } 
        else {
            result = "Computer Wins 😢";
            colour.style.backgroundColor="Red";
            
        }

        Result.textContent = result;
    });
});
