const durianId = document.getElementById("durianId");
 function GetRandom(min,max){
//this will select a number between min and max
 return Math.round(Math.random() * (max - min)) + min; 
 }
 function MoveDurian() {
	 durianId.style.left = GetRandom(0, 500) + "px"; 
	 durianId.style.top = GetRandom(0, 500) + "px";
	 }
 var moveDurianItvId = setInterval(MoveDurian, 1000);
 const scoreBox=document.getElementById("scoreBox");
 var score=0;  //to track how many clicks 
 function durianCatch() {
	 //increases score after clicking 
	 score++;
 //update html scorebox
 scoreBox.innerHTML = "Score: " + score;
 }
 //link durian to mouseclick to durianCatch function 
 durianId.addEventListener("click",durianCatch);