// Get and display the player's name.
let playerName = "Player";

document.getElementById('greeting').textContent = "Welcome, " + playerName + "!";
document.getElementById('playerLabel').textContent = playerName;

document.getElementById('startButton').addEventListener('click', function () {
    const enteredName = document.getElementById('startName').value.trim();

    playerName = enteredName || "Player";

    document.getElementById('greeting').textContent = "Welcome, " + playerName + "!";
    document.getElementById('playerLabel').textContent = playerName;
});

// Track round wins and the number of series victories.
let playerWins = 0;
let computerWins = 0;
let playerStreak = 0;

// Load the victory embed and request autoplay.
function playVictoryMusic() {
    document.getElementById('victoryMusic').src =
        "https://suno.com/embed/2122ab4e-42a3-4e33-b074-ad0d79b394c7" +
        "?autoplay=true";
}

// Load the defeat embed and request autoplay.
function playDefeatMusic() {
    document.getElementById('defeatMusic').src =
        "https://suno.com/embed/bcdffde1-53a6-4789-99e5-604b77742577" +
        "?autoplay=true";
}

// Play one round, update scores, and show the round result.
function playRound(playerChoice) {
    console.log("Player has picked: " + playerChoice)

    // Generate Dr. Doom's random choice.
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

    // Determine whether the player, Doom, or neither won the round.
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

// Update round scores and the result message.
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

// Update the visible round scoreboards.
document.getElementById('playerScore').textContent = playerWins;
document.getElementById('computerScore').textContent = computerWins;

// End the series after either side reaches four wins.
if (playerWins === 4 || computerWins === 4) {
    const playerWon = playerWins === 4;

    if (playerWon) {
        playerStreak++;
        playVictoryMusic();
    } else {
        playerStreak = 0;
        playDefeatMusic();
    }

    document.getElementById('streakCounter').textContent =
        "Streak: " + playerStreak;
    document.getElementById('streakCounter').classList.remove('d-none');

    document.getElementById('winBanner').classList.remove('d-none');
    document.getElementById('victoryImage').classList.toggle('d-none', !playerWon);
    document.getElementById('defeatImage').classList.toggle('d-none', playerWon);
    document.getElementById('resetImage').src = playerWon
        ? "Images/F4%20again.png"
        : "Images/Doom%20again.png";
}

// Map each choice to its displayed image.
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

// The Special button acts as an instant player victory.
document.getElementById('specialButton').addEventListener('click', function (event) {
    event.preventDefault();
    document.getElementById('f4Mystery').src = "Images/explosion.png";
    document.getElementById('doomMystery').src = "Images/explosion.png";
    playerWins = 4;
    playerStreak++;
    playVictoryMusic();
    document.getElementById('streakCounter').classList.remove('d-none');
    document.getElementById('playerScore').textContent = playerWins;
    document.getElementById('winBanner').classList.remove('d-none');
        document.getElementById('victoryImage').classList.remove('d-none');
        document.getElementById('streakCounter').textContent = "Streak: " + playerStreak;
        document.getElementById('defeatImage').classList.add('d-none');
        document.getElementById('resetImage').src = "Images/F4%20again.png";
});

// Reset the round state and stop both music embeds.
document.getElementById('resetBtn').addEventListener('click', function () {
    playerWins = 0;
    computerWins = 0;

    document.getElementById('playerScore').textContent = "0";
    document.getElementById('computerScore').textContent = "0";
    document.getElementById('winBanner').classList.add('d-none');
    document.getElementById('victoryMusic').src = "about:blank";
    document.getElementById('defeatMusic').src = "about:blank";
});

