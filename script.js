let randomNumber = 11;
let randomNumberGuess = parseInt(prompt("Enter the maximum number (Range 1 to 20!"));
let count = 0;
while(randomNumberGuess !== randomNumber){
console.log("Guess again, You LOST!");
count ++;
if(randomNumberGuess<randomNumber){
    console.log("TOO LOW!");
}
else{
    console.log("TOO HIGH");
}
randomNumberGuess = parseInt(prompt("Enter the maximum number (Range 1 to 20!"));
}
console.log(`You WON and Number of Guess were ${count}`)