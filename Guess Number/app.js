// Guess The Number Game



let secretNumber =7;

let userNumber = +prompt("Guess the number from 1-10");

if(userNumber === secretNumber){
    console.log("Bingo! Correct Answer");
    document.writeln("Bingo! Correct Answer");
}else if (userNumber === secretNumber+1 || userNumber === secretNumber-1){
    console.log("Close enough to the correct answer");
    document.writeln("Close enough to the correct answer");
}else if (userNumber === secretNumber+2 || userNumber === secretNumber-2){
    console.log("You are getting closed");
    document.writeln("You are getting closed");
}else {
    console.log("Try different number");
    document.writeln("Try different number");
}

