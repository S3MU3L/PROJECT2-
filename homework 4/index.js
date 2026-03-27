let randomNumber = Math.floor(Math.random() * 10) + 1;
let userGuess = prompt("Guess a number between 1 and 10");

if (parseInt(userGuess) === randomNumber) {
  console.log("Correct! You guessed right.");
} else {
  console.log("Wrong! The number was " + randomNumber);
}
