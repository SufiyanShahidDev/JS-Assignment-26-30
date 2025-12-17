
// Answer1

var num = +prompt("Enter a positive integer:");

console.log("Number: " + num);
console.log("Round off value: " + Math.round(num));
console.log("Floor value: " + Math.floor(num));
console.log("Ceil value: " + Math.ceil(num));

alert(
    "Number: " + num +
    "\nRound off value: " + Math.round(num) +
    "\nFloor value: " + Math.floor(num) +
    "\nCeil value: " + Math.ceil(num)
);

// Answer2

var num = +prompt("Enter a negative floating point number:");

console.log("Number: " + num);
console.log("Round off value: " + Math.round(num));
console.log("Floor value: " + Math.floor(num));
console.log("Ceil value: " + Math.ceil(num));

alert(
    "Number: " + num +
    "\nRound off value: " + Math.round(num) +
    "\nFloor value: " + Math.floor(num) +
    "\nCeil value: " + Math.ceil(num)
);

// Answer3

var num = +prompt("Enter any number:");

var absoluteValue = Math.abs(num);

console.log("Number: " + num);
console.log("Absolute value: " + absoluteValue);

alert("Absolute value of " + num + " is " + absoluteValue);

// Answer4

var diceValue = Math.floor(Math.random() * 6) + 1;

console.log("Dice value: " + diceValue);

alert("Dice value: " + diceValue);

// Answer5

var randomNum = Math.random();

var coin;
if (randomNum < 0.5) {
    coin = "Heads";
} else {
    coin = "Tails";
}

alert("Random Coin Value: " + coin);

// Answer6

var randomNum = Math.floor(Math.random() * 100) + 1;

alert("Random Number Between 1 and 100: " + randomNum);
console.log("Random Number Between 1 and 100: " + randomNum);

// Answer7

var input = prompt("Enter your weight:");

var weight = parseFloat(input);

console.log("User Input: " + input);
console.log("Parsed Weight: " + weight + " kg");

alert("Your weight is: " + weight + " kg");

// Answer8

var secret = Math.floor(Math.random() * 10) + 1;

var guess = +prompt("Guess the number between 1 and 10");

if (guess === secret) {
    alert("Congratulations! You guessed the secret number!");
} else {
    alert("Sorry, wrong guess. The secret number was: " + secret);
}

console.log("Secret Number:", secret);
console.log("User Guess:", guess);