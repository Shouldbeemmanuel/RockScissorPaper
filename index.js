let score = JSON.parse(localStorage.getItem("score")) || {
  wins: 0,
  losses: 0,
  draw: 0,
};

function playGame(playerMove) {
  const computerMove = pickComputerMove();

  document.querySelector(
    ".js-move"
  ).innerHTML = `You played <img class = "move-img" src = "images/${playerMove}-emoji.png">. <img class = "move-img" src = "images/${computerMove}-emoji.png"> Computer played.`;

  let result = "";
  if (playerMove === "Rock") {
    if (computerMove === "Rock") {
      result = "Draw.";
    } else if (computerMove == "Scissor") {
      result = "You Win!!";
    } else if (computerMove == "Paper") {
      result = "You Lose :(";
    }
  } else if (playerMove === "Scissor") {
    if (computerMove === "Rock") {
      result = "You Lose :(";
    } else if (computerMove == "Scissor") {
      result = "Draw.";
    } else if (computerMove == "Paper") {
      result = "You Win!!";
    }
  } else if (playerMove === "Paper") {
    if (computerMove === "Rock") {
      result = "You Win!!";
    } else if (computerMove == "Scissor") {
      result = "You Lose :(";
    } else if (computerMove == "Paper") {
      result = "Draw.";
    }
  }

  document.querySelector(".js-result").innerHTML = result;

  if (result === "You Win!!") {
    score.wins += 1;
  } else if (result === "You Lose :(") {
    score.losses += 1;
  } else if (result === "Draw.") {
    score.draw += 1;
  }

  updateScore();

  localStorage.setItem("score", JSON.stringify(score));

  //                 alert(`You picked ${playerMove}. Computer Picked ${computerMove}. ${result}
  // Wins: ${score.wins}, Losses: ${score.losses}, Draws: ${score.draw}`);
}

function pickComputerMove() {
  let computerMove = "";
  let randomNumber = Math.random();

  if (randomNumber >= 0 && randomNumber <= 1 / 3) {
    computerMove = "Rock";
  } else if (randomNumber >= 1 / 3 && randomNumber <= 2 / 3) {
    computerMove = "Scissor";
  } else if (randomNumber >= 2 / 3 && randomNumber <= 1) {
    computerMove = "Paper";
  }

  return computerMove;
}

function updateScore() {
  document.querySelector(
    ".js-score"
  ).innerHTML = `Win: ${score.wins}, Loss: ${score.losses}, Draw: ${score.draw}`;
}

let isAutoPlaying = false;
let intervalId;

function autoplay() {
  if (!isAutoPlaying) {
    intervalId = setInterval(function () {
      const playerMove = pickComputerMove();
      playGame(playerMove);
    }, 3000);
    isAutoPlaying = true;
  } else {
    clearInterval(intervalId);
    isAutoPlaying = false;
  }
}
