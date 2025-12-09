let score = JSON.parse(localStorage.getItem("score")) || {
  wins: 0,
  losses: 0,
  draw: 0,
};

document.querySelector(".js-rock-button").addEventListener("click", () => {
  playGame("Rock");
});

document.querySelector(".js-scissor-button").addEventListener("click", () => {
  playGame("Scissor");
});

document.querySelector(".js-paper-button").addEventListener("click", () => {
  playGame("Paper");
});

document.querySelector(".js-reset-button").addEventListener("click", () => {
  (score.wins = 0),
    (score.losses = 0),
    (score.draw = 0),
    localStorage.clear(),
    updateScore();
});

document.querySelector(".js-autoplay-button").addEventListener("click", () => {
  autoplay();
});

document.body.addEventListener("keydown", (event) => {
  if (event.key === "r") {
    playGame("Rock");
  } else if (event.key === "s") {
    playGame("Scissor");
  } else if (event.key === "p") {
    playGame("Paper");
  } else if (event.key === "a") {
    autoplay();
  } else if (event.key === "Escape") {
    score.wins = 0;
    score.losses = 0;
    score.draw = 0;
    localStorage.clear();
    updateScore();
  }
});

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

  if(score.wins === 3){
    alert('You Won the Game!!!');
    score.wins = 0;
    score.losses = 0;
    score.draw = 0;
    localStorage.clear();
    updateScore();
  } else if(score.losses === 3){
    alert('You Lost the Game!!!');
    score.wins = 0;
    score.losses = 0;
    score.draw = 0;
    localStorage.clear();
    updateScore();
  }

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
    intervalId = setInterval(() => {
      const playerMove = pickComputerMove();
      playGame(playerMove);
    }, 1000);
    document.querySelector(".autoplayBtn").innerHTML = "Stop auto play";
    isAutoPlaying = true;
  } else {
    clearInterval(intervalId);
    document.querySelector(".autoplayBtn").innerHTML = "Auto Play";
    isAutoPlaying = false;
  }
}
