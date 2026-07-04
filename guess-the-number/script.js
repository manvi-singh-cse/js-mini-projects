/*
Can also try with multiple functions like, 
vaalidate guess
check guess 
display message 
etc
*/


let count = 10;

const submitBtn = document.querySelector(".submitGuess");
const errorMsg = document.querySelector(".errorMsg");
const winningMsg = document.querySelector(".winningMsg");
let prevGuessesArr = [];

function CompNumber(){
    return Math.floor((Math.random() * 100 ) + 1);
}

let randomNumber = CompNumber();

submitBtn.addEventListener("click", (e) => {
    e.preventDefault();

    let input = parseInt(document.getElementById("guess").value);

    if(count <= 0){
        errorMsg.innerHTML = `<p class="newPara">No chances left! Game Over.</p>`;
        submitBtn.disabled = true;
        return;
    } 
    else if(input <= 0 || input > 100 || isNaN(input)){
        errorMsg.innerHTML = `<p class="newPara">Enter a valid integer.;</p>`;
        return;
    } 
    else {
        errorMsg.innerHTML = "";
        count--;
        prevGuessesArr.push(input);

        if(randomNumber == input){
            winningMsg.innerHTML = `<p class="newPara"> Yayyy!!! You guesses it right! </p>`;
        }       
        else {
            winningMsg.innerHTML = `<p class="newPara"> Try Again! </p>`;
            const previousGuess = document.querySelector(".previousGuess");
            previousGuess.innerHTML = `<p class="newPara">Previous Guesses: ${prevGuessesArr}</p>`; 
            
            const remainingChances = document.querySelector(".remainingChances");
            remainingChances.innerHTML = `<p class="newPara">Remaining Chances: ${count} </p>`;
        }   
    }
})



const prevGuessesLabel = document.querySelector(".prevGuessesLabel");
