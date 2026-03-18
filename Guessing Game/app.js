const maxNum = prompt("Enter the max number!!");
// maxNum = parseInt(maxNum);
const randomNum = Math.floor(Math.random() * maxNum) + 1;  //1 to maxNum

let guess = prompt("Guess the number...");
while(true){
    if(guess == "quit"){
        console.log("You quit!!");
        break;
    }

    if(guess == randomNum){
        console.log("Congrats!! You got the number ", randomNum);
        break;
    }else if(guess < randomNum){
        guess = prompt("HINT: Your guess is small. Please try again!!");
    }else{
        guess = prompt("HINT: Your guess is large. Please try again!!");
    }
}