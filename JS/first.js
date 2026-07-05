let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector(".reset-btn");
let newgamebtn = document.querySelector(".new-btn");
let msgbox = document.querySelector(".msg-box");
let msg = document.querySelector(".msg");

let turnx =true;
let count =0;

const wincondition = [
    [0, 1, 2], 
    [3, 4, 5], 
    [6, 7, 8], 
    [0, 3, 6], 
    [1, 4, 7], 
    [2, 5, 8], 
    [0, 4, 8], 
    [2, 4, 6]
];

const resetGame = () =>{
    turnx = true;
    count =0;
    enableBox();
    msgbox.classList.add("hide");
};

const newGame = () =>{
    turnx = true;
    count =0;
    enableBox();
    msgbox.classList.add("hide");
};

const gameDraw = () =>{
    turnx = true;
    count =0;
    disableBox();
    msg.innerText ="Game was a Draw";
    msgbox.classList.remove("hide");
}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("button was clicked");
        if (turnx){
            box.innerText ="X";
            turnx=false;
        }
        else{
            box.innerText ="O";
            turnx=true;
        }
        box.disabled=true;
        count++;

        let isWinner = checkWinner();
        if (count ==9 && !isWinner){
            gameDraw();
        }
        
    });
});

const disableBox = () => {
    for(let box of boxes) {
        box.disabled=true;
    }
};

const enableBox = () => {
    for(let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

const showWinner =(winner) =>{ 
    msg.innerText =`Congratulation, Winner is ${winner}`;
    msgbox.classList.remove("hide");
    disableBox();
};



const checkWinner=() =>{
    for (let pattern of wincondition){
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if (pos1val != "" && pos2val !="" && pos3val !="") {
            if (pos1val === pos2val && pos2val === pos3val){
                console.log("winner is", pos1val);
                showWinner(pos1val);
                return true;
            }            
        }
    }
    return false;
   
};

resetbtn.addEventListener("click",resetGame);

newgamebtn.addEventListener("click",newGame);