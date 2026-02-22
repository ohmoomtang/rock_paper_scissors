const playerScoreText = document.getElementsByClassName('player_score')[0];
const computerScoreText = document.getElementsByClassName('computer_score')[0];
const rockPlayerButton = document.getElementById('rock_player');
const paperPlayerButton = document.getElementById('paper_player');
const scissorPlayerButton = document.getElementById('scissor_player');

let playerScore = 0;
let computerScore = 0;

rockPlayerButton.addEventListener('click', (e) => playerRock(e));
paperPlayerButton.addEventListener('click', (e) => playerPaper(e));
scissorPlayerButton.addEventListener('click', (e) => playerScissor(e));

function playerRock(e) {
  e.preventDefault();
  playRound('rock');
  if (playerScore === 5) {
    alert('You win!');
    disableButton();
  } else if (computerScore === 5) {
    alert('You lose!');
    disableButton();
  }
}

function playerPaper(e) {
  e.preventDefault();
  playRound('paper');
  if (playerScore === 5) {
    alert('You win!');
    disableButton();
  } else if (computerScore === 5) {
    alert('You lose!');
    disableButton();
  }
}

function playerScissor(e) {
  e.preventDefault();
  playRound('scissors');
  if (playerScore === 5) {
    alert('You win!');
    disableButton();
  } else if (computerScore === 5) {
    alert('You lose!');
    disableButton();
  }
}

function disableButton() {
  rockPlayerButton.disabled = true;
  paperPlayerButton.disabled = true;
  scissorPlayerButton.disabled = true;
}

function getComputerChoice() {
  const choices = ['rock', 'paper', 'scissors'];
  return choices[Math.floor(Math.random() * choices.length)];
}

function playRound(playerSelection) {
  const computerSelection = getComputerChoice();
  const playerChoice = playerSelection.toLowerCase();
  const computerChoice = computerSelection.toLowerCase();
  switch (playerChoice) {
    case 'paper':
      if (computerChoice === 'scissors') {
        computerScore++;
        alert('You Lose! Scissors beats Paper');
        computerScoreText.innerText = `Computer Score : ${computerScore}`;
        break;
      } else if (computerChoice === 'rock') {
        playerScore++;
        alert('You Win! Paper beats Rock');
        playerScoreText.innerText = `Player Score : ${playerScore}`;
        break;
      } else {
        alert('Draw');
        break;
      }

    case 'rock':
      if (computerChoice === 'scissors') {
        playerScore++;
        alert('You Win! Rock beats Scissors');
        playerScoreText.innerText = `Player Score : ${playerScore}`;
        break;
      } else if (computerChoice === 'paper') {
        computerScore++;
        alert('You Lose! Paper beats Rock');
        computerScoreText.innerText = `Computer Score : ${computerScore}`;
        break;
      } else {
        alert('Draw');
        break;
      }

    case 'scissors':
      if (computerChoice === 'rock') {
        computerScore++;
        alert('You Lose! Rock beats Scissors');
        computerScoreText.innerText = `Computer Score : ${computerScore}`;
        break;
      } else if (computerChoice === 'paper') {
        playerScore++;
        alert('You Win! Scissors beats Paper');
        playerScoreText.innerText = `Player Score : ${playerScore}`;
        break;
      } else {
        alert('Draw');
        break;
      }

    default:
      break;
  }
}
