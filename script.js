let userscore=0
let compscore=0

const choices=document.querySelectorAll(".choice")
const msg=document.querySelector("#msg")
const userscorepara=document.querySelector("#user-score")
const compscorepara=document.querySelector("#comp-score")
const gencompchoice=()=>{
    const option=["rock", "paper", "scissor"]
    const randomindx=Math.floor(Math.random()*3)
    return option[randomindx]
}

const showwinner=(userwin,userchoice,compchoice)=>{
    if (userwin) {
        console.log('you win!!');
        msg.innerHTML=`You Win! Your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor="green";
        userscore++
        userscorepara.innerHTML=userscore
    }
    else{
        compscore++
        compscorepara.innerHTML=compscore
        console.log('you lose');
        msg.innerHTML=`You Lose! ${compchoice} beats Your ${userchoice}`;
        msg.style.backgroundColor="red";
        
    }
}
const playgame=(userchoiceid)=>{
    console.log('User Choice =',userchoiceid);
    //generate computer choice 
    const compchoice=gencompchoice();
    console.log("Computer choice=",compchoice);
    if(userchoiceid==compchoice){
        console.log('Game was Draw'); 
        msg.innerHTML="Game Was Draw"  
        msg.style.backgroundColor="#0672141";

    }
    else{
        let userwin=true
        if (userchoiceid==="rock") {
            userwin = compchoice ==="paper" ?false:true
        }
        else if(userchoiceid==="paper"){
            userwin=compchoice==="scissor"?false:true // aagar computer scissor chose kre ga to userwin false or computer rock chose kre ga to urserwin true 
        }
        else if(userchoiceid==="scissor"){
            userwin=compchoice==="rock"?false:true
        }
        showwinner(userwin,userchoiceid,compchoice)
    }
}

choices.forEach((choice) => {
    console.log(choice)
    choice.addEventListener("click",()=>{
        const userchoiceid=choice.getAttribute("id")
        playgame(userchoiceid)

    });
});
