const choiceButtons = document.querySelectorAll("[data-choice]");
const roundResult = document.querySelector("#roundResult");
const playerScoreElement = document.querySelector("#playerScore");
const computerScoreElement = document.querySelector("#computerScore");
const historyList = document.querySelector("#history");
const resetButton = document.querySelector("#resetButton");

const choices = ["pierre", "feuille", "ciseaux"];
let playerScore = 0;
let computerScore = 0;
let gameFinished = false;

function playRound(playerChoice) {
  if (gameFinished) return;
  const computerChoice = choices[Math.floor(Math.random() * choices.length)];
  let message;

  if (playerChoice === computerChoice) {
    message = "Égalité !";
  } else if (
    (playerChoice === "pierre" && computerChoice === "ciseaux") ||
    (playerChoice === "feuille" && computerChoice === "pierre") ||
    (playerChoice === "ciseaux" && computerChoice === "feuille")
  ) {
    playerScore++;
    message = "Vous gagnez cette manche !";
  } else {
    computerScore++;
    message = "L’ordinateur gagne cette manche.";
  }

  playerScoreElement.textContent = playerScore;
  computerScoreElement.textContent = computerScore;
  roundResult.textContent = `Vous : ${playerChoice} · Ordinateur : ${computerChoice}. ${message}`;

  const historyItem = document.createElement("li");
  historyItem.textContent = `${playerChoice} contre ${computerChoice} — ${message}`;
  historyList.prepend(historyItem);

  if (playerScore === 5 || computerScore === 5) {
    gameFinished = true;
    roundResult.textContent += playerScore === 5 ? " Bravo, vous avez gagné la partie !" : " Partie terminée : l’ordinateur a gagné.";
  }
}

choiceButtons.forEach((button) => {
  button.addEventListener("click", () => playRound(button.dataset.choice));
});

resetButton.addEventListener("click", () => {
  playerScore = 0;
  computerScore = 0;
  gameFinished = false;
  playerScoreElement.textContent = "0";
  computerScoreElement.textContent = "0";
  roundResult.textContent = "Nouvelle partie ! La première équipe à 5 points gagne.";
  historyList.replaceChildren();
});
