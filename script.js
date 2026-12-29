//Get Username to use in site
let playerName = "Player";

document.getElementById('greeting').textContent = "Welcome, " + playerName + "!";
document.getElementById('playerLabel').textContent = playerName;

document.getElementById('startButton').addEventListener('click', function () {
    const enteredName = document.getElementById('startName').value.trim();

    playerName = enteredName || "Player";

    document.getElementById('greeting').textContent = "Welcome, " + playerName + "!";
    document.getElementById('playerLabel').textContent = playerName;
});

//Set Scoring Variables
let playerWins = 0;
let computerWins = 0;

// Function To Play Game
function playRound(playerChoice) {
    console.log("Player has picked: " + playerChoice)

        //Get Computers Choice
    let randomNumber = Math.floor(Math.random() * 3)
    let computerChoice 

    if(randomNumber === 0){
        computerChoice = 'rock'
    }else if (randomNumber === 1){
        computerChoice = 'paper'
    }else {
        computerChoice = 'scissors'
    }
    console.log("Computers choice: " + computerChoice)

//Show choices as images on screen
    const playerImages = {
Rock: "Images/Thing%20rock.png",
Paper: "Images/Reed%20paper.png",
Scissors: "Images/Sue%20Scissors.png"
    };
    const computerImages = {
        rock: "Images/Pixel%20Doom%20Rock.png",
        paper: "Images/Pixel%20Doom%20Paper.png",
        scissors: "Images/Pixel%20Doom%20Scissors.png"
    };

    document.getElementById('playerImg').src = playerImages[playerChoice];
    document.getElementById('computerImg').src = computerImages[computerChoice];
    document.getElementById('f4Mystery').src = playerImages[playerChoice];
    document.getElementById('doomMystery').src = computerImages[computerChoice];
}

document.getElementById('specialButton').addEventListener('click', function (event) {
    event.preventDefault();
    document.getElementById('f4Mystery').src = "Images/explosion.png";
    document.getElementById('doomMystery').src = "Images/explosion.png";
});