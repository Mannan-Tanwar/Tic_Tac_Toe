boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let newbtn = document.querySelector("#newbtn");
let wincontainer = document.querySelector(".winner");
let msg = document.querySelector("#msg");
let turn = true;
let player;
winpatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];
boxes.forEach((b)=>{
    b.addEventListener("click",()=>{
        if(turn==true){
            b.innerHTML = "X";
            turn = false;
        }
        else{
            b.innerHTML = "O";
            turn = true;
        }
        b.disabled = true;
        checkwin();
    });
});
resetbtn.addEventListener("click",reset);
newbtn.addEventListener("click",reset);
const checkwin = ()=>{
    winpatterns.forEach((pattern)=>{
        let pos1= boxes[pattern[0]].innerHTML;
        let pos2= boxes[pattern[1]].innerHTML;
        let pos3= boxes[pattern[2]].innerHTML;
        if(pos1!="" && pos1==pos2 && pos2==pos3){
            player = pos1;
            showWinner();
        }
})};

const showWinner = ()=>{
    msg.innerHTML = `Player ${player} wins!`;
    wincontainer.classList.remove("hide");
    disabledBoxes();
};
const disabledBoxes = ()=>{
    boxes.forEach((b)=>{
        b.disabled = true;
    });
};

const enableBoxes = ()=>{
    boxes.forEach((b)=>{
        b.disabled = false;
        b.innerHTML = "";
    });
};
function reset(){
    turn = true;
    enableBoxes();
    wincontainer.classList.add("hide");
};
