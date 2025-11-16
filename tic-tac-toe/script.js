let boxes=document.querySelectorAll(".box");
let resetBtn=document.querySelector("#reset");
let msgContainer=document.querySelector(".msg-container");
let newBtn=document.querySelector("#new-Btn");
let msg=document.querySelector("#msg");
let StartWithO=localStorage.getItem("StartWithO");
if(StartWithO===null){
    StartWithO=true;
 }
else{
    StartWithO=StartWithO==="true";
}
let turnO=StartWithO;
let clicked=0;
let WinPatterns=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]
const reset=()=>{
   StartWithO=!StartWithO;
   localStorage.setItem("StartWithO",StartWithO);
   turnO=StartWithO;
    enableBtn();
    msgContainer.classList.add("hide");
    clicked=0; 
}
boxes.forEach((box)=>{
box.addEventListener("click",()=>
  {  
   if(turnO){
    box.innerText="O";
    turnO=false;
   }
   else{
    box.innerText="X";
    turnO=true;
   }
   box.disabled=true;
   if(checkWinner())
     return;
   clicked++;
   if(clicked == 9){
    msg.innerText="Match Draw";
    msgContainer.classList.remove("hide");
    localStorage.setItem("StartWithO",StartWithO);
   }
   })
 })
const disableBtn=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};
const enableBtn=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";    
    }
};
const showWinner=(Winner)=>{
     msg.innerText=`Congratulations Winner is ${Winner}`;
    msgContainer.classList.remove("hide");
    disableBtn();
    if(Winner==="O"){
        localStorage.setItem("StartWithO",true);
    }
    else if(Winner==="X"){
        localStorage.setItem("StartWithO",false);
    }
};
const checkWinner=()=>{
    for(let pattern of WinPatterns)
        {
        let val1=boxes[pattern[0]].innerText;
        let val2=boxes[pattern[1]].innerText;
        let val3=boxes[pattern[2]].innerText; 
        if(val1 !=""&& val2 !=""&& val3 !="")
            {
            if(val1===val2 && val2===val3)
                {
                console.log("Winner is" ,val2);
                showWinner(val1);
                return true;
            }
        }
    }
}; 
resetBtn.addEventListener("click",reset);
newBtn.addEventListener("click",reset);