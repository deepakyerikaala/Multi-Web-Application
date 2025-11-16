let UserScore=0;
let CompScore=0;
let choices=document.querySelectorAll(".choice");
let msg=document.querySelector(".msg");
let CompScorepara=document.querySelector("#Comp-Score");
let UserScorepara=document.querySelector("#User-Score");
let User=document.querySelector("#User");
let Comp=document.querySelector("#Comp");

const GameDraw=(UserChoice)=>{
    msg.innerText=`Match Draw, Both Choosen ${UserChoice}. Play again`;
    msg.style.backgroundColor=" rgba(0, 0, 0, 0.893)";
}
const ShowWinner=(UserWin,UserChoice,CompChoice)=>{
    if(UserWin==true){
        UserScore++;
        UserScorepara.innerText=UserScore;
        msg.innerText=`You Win!, Yours ${UserChoice} beats ${CompChoice}`;
        msg.style.backgroundColor="green"; 
    }
    else{
        CompScore++;
        CompScorepara.innerText=CompScore;
        msg.innerText=`Computer Win!, ${CompChoice} beats yours ${UserChoice}`;
        msg.style.backgroundColor="red";
    }
}
const PlayGame=(UserChoice)=>{
    const CompChoice=GenCompChoice();
    if(UserChoice===CompChoice){
        GameDraw(UserChoice);
    }
    else{
        let UserWin=true;
        if(UserChoice==="rock"){
            UserWin=CompChoice=="papper" ? false : true ;
        }
        else if(UserChoice==="papper"){
            UserWin=CompChoice=="sciccor" ? false : true ;
        }
        else{
            UserWin=CompChoice=="rock" ? false : true ; 
        }
         ShowWinner(UserWin,UserChoice,CompChoice);
    }
};
const GenCompChoice=()=>{
    const options=["rock","papper","sciccor"];
    const choiceidx=Math.floor(Math.random()*3);
    return options[choiceidx];   
}
 choices.forEach((ch)=>{
    ch.addEventListener("click",()=>{
        const UserChoice=ch.getAttribute("id");
        PlayGame(UserChoice);
    })
 })