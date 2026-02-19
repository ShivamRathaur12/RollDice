btn=document.querySelector("button");
img=document.querySelector("img");
btn.addEventListener("click",()=>{
    console.log("btn was click");
    RollDice();
    
});

function RollDice(){
   img.src="dice-game.gif"; 

setTimeout(()=>{
let num=Math.floor(Math.random()*6)+1;
img.src="dice"+num+".jpg";
},1000);
    
}