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

    let roundResult = "tie";

if (playerChoice === "Rock") {
    if (computerChoice === "scissors") roundResult = "player";
    else if (computerChoice === "paper") roundResult = "computer";
} else if (playerChoice === "Paper") {
    if (computerChoice === "rock") roundResult = "player";
    else if (computerChoice === "scissors") roundResult = "computer";
} else if (playerChoice === "Scissors") {
    if (computerChoice === "paper") roundResult = "player";
    else if (computerChoice === "rock") roundResult = "computer";
}

if (roundResult === "player") {
    playerWins++;
    document.getElementById('roundResult').textContent =
        playerName + " wins the round!";
} else if (roundResult === "computer") {
    computerWins++;
    document.getElementById('roundResult').textContent =
        "Dr. Doom wins the round!";
} else {
    document.getElementById('roundResult').textContent =
        "Tie!";
}

document.getElementById('playerScore').textContent = playerWins;
document.getElementById('computerScore').textContent = computerWins;

if (playerWins === 4 || computerWins === 4) {
    const playerWon = playerWins === 4;

    document.getElementById('winBanner').classList.remove('d-none');
    document.getElementById('victoryImage').classList.toggle('d-none', !playerWon);
    document.getElementById('defeatImage').classList.toggle('d-none', playerWon);
    document.getElementById('resetImage').src = playerWon
        ? "Images/F4%20again.png"
        : "Images/Doom%20again.png";
}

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
    playerWins = 4;
    document.getElementById('playerScore').textContent = playerWins;
});

document.getElementById('resetBtn').addEventListener('click', function () {
    playerWins = 0;
    computerWins = 0;

    document.getElementById('playerScore').textContent = "0";
    document.getElementById('computerScore').textContent = "0";
    document.getElementById('winBanner').classList.add('d-none');
});

