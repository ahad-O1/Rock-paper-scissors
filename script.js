let userScore = 0;
let compScore = 0;
const choices = document.querySelectorAll(".choice");
const msg=document.querySelector("#msg")
const usersScorePara=document.querySelector("#user-score");
const compScorepara=document.querySelector("#computer-score")
const showWinner=(userWin,userChoice,compChoice)=>{
if(userWin){
    userScore++;
    usersScorePara.innerText=userScore;
    msg.innerText=`you win! Your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor="green"
}
else{
    compScore++;
    compScorepara.innerText=compScore;
    msg.innerText=`you loose ${compChoice} beats ${userChoice}`;
    msg.style.backgroundColor="red"
}
}
const drawGame = () => {
    msg.innerText=("match was draw");
    msg.style.backgroundColor="black"
}
const gencompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randomIdx = Math.floor(Math.random() * 3);
    return options[randomIdx];
}
const platGame = (userChoice) => {
    const compChoice = gencompChoice();
    if (userChoice === compChoice) {
        console.log(drawGame())
    }
    else {
        let userWin = true;

        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        }
        else if(userChoice==="paper")
        {
            userWin=compChoice==="scissors"?false:true;
        }
        else 
        {
            userWin=compChoice==="rock"?false:true; 
        }
    showWinner(userWin,userChoice,compChoice);

    }
}
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id")
        platGame(userChoice);
    })

})