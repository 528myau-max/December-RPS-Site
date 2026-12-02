//Get Username to use in site
let playerName = prompt("What is your name?");

if(playerName === "" || playerName === null) {
    playerName = "Player";
}

document.getElementById('greeting').textContent = "Welcome, " + playerName + "!";
document.getElementById('playerLabel').textContent = playerName

//Set Scoring Variables
let playerWins = 0;
let computerWins = 0;

// Function To Play Game
function playRound(playerChoice) {
    console.log("Player has picked: " + playerChoice)
}