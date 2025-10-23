// Guess The Number Game



let secretNumber =9;

let userNumber = +prompt("Guess the number from 1-10");

if(userNumber === secretNumber){
    console.log("Bingo! Correct Answer");
}else if (userNumber === 6){
    console.log("Close enough to the correct answer");
}else if (userNumber === 8){
    console.log("Close enough to the correct answer");
}else if (userNumber === 5){
    console.log("You are getting closed");
}else if (userNumber === 9){
    console.log("You are getting closed");
}else {
    console.log("Try different number");
}

