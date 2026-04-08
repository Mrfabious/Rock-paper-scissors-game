function getComputerChoice() {
    let randomNum = Math.floor(Math.random() * 3) + 1;
    if (randomNum === 1) {
        return "rock"
    } else if (randomNum === 2) {
        return "paper";
    } else {
        return "scissors";
    }
}


function getHumanChoice() {
    let humanInput = prompt("Enter rock, paper or scissors:");
    humanInput = humanInput.toLowerCase();
    return humanInput;
}

function playRound(humanChoice, computerChoice) {
    if (humanChoice == computerChoice) {
        return "It's a tie!";
    } else if (humanChoice == "rock" && computerChoice == "scissors") {
        return "You win!;"
    } else if (humanChoice == "paper" && computerChoice == "rock") {
        return "You win!";
    } else if (humanChoice == "scissors" && computerChoice == "paper") {
        return "You win!";
    } else {
        return "You lose!";
    }
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    for (let i = 0; i < 5; i++) {
        let humanChoice = getHumanChoice();
        let computerChoice = getComputerChoice();
        let result = playRound(humanChoice, computerChoice);
        console.log(result);
        if (result == "You win!") {
            humanScore++;
        } else if (result == "You lose!") {
            computerScore++;
        }
        console.log(`Round ${i + 1}:`);
        
    }

    console.log(`Final Score: You: ${humanScore} - Computer: ${computerScore}`);

    if (humanScore > computerScore) {
        console.log("You won the game!");
    } else if (computerScore > humanScore) {
        console.log("Computer wins the game!");
    } else {
        console.log("The game is a tie!");
    }
}
playGame();
