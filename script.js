// play game 
let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");

const msg=document.querySelector("#msg");

const userPara=document.querySelector("#user-score");
const compPara=document.querySelector("#comp-score");

// comp choice
const genCompChoice=()=>{
    const options=["rock","paper","scissor"];
    const index=Math.floor(Math.random()*3);

    return options[index];
};

// draw game condition
const drawGame=()=>{
    msg.innerText="It's a DRAW!! Play Again";
    msg.style.backgroundColor="#081b31";
    msg.style.color="white";
};

//show winners
const showWin=(userWin,userChoice,compChoice)=>{
    if(userWin){
        userScore++;
        userPara.innerText=userScore;
        msg.innerText=`You Win ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";
        msg.style.color="white";
        // console.log("you win");
    }

    else{
        compScore++;
        compPara.innerText=compScore;
        msg.innerText=`Comp Win ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor="red";
        msg.style.color="white";
        // console.log("comp win");
    }
};

let userWin=true;


//user and comp choice k base par game khelo
const playGame=(userChoice)=>{
    //user choice
    // console.log("userchoice is:",userChoice);
    //comp choice
    const compChoice=genCompChoice();
    // console.log("comp choice is:",compChoice);

    if(userChoice === compChoice){
        drawGame();
    }
    else{
        //game is not draw

        if(userChoice === "rock"){
            // paper,scissors
            userWin=compChoice === "paper"? false:true;
        }

        else if(userChoice === "scissor"){
            //rock,paper
            userWin=compChoice === "rock"? false:true;
        }

        else{
            //rock,scissors
            userWin=compChoice === "rock"? true:false;
        }

        showWin(userWin,userChoice,compChoice);
    }
    
};


//konsi choice choose hui
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
    });
});