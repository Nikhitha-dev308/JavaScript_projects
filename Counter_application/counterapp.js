document.getElementById("incrementBtn").addEventListener("click",incrementCounter);
document.getElementById("decrementBtn").addEventListener("click",decrementCounter);
document.getElementById("resetbtn").addEventListener("click",resetButton);

let counterDisplay = document.getElementById("counterDisplay");
let counterValue = 0;

function updateCounterDisplay(){
    counterDisplay.textContent = counterValue;
}
function incrementCounter(){
    counterValue++;
    updateCounterDisplay();
}


function decrementCounter(){
    if(counterValue > 0){
        counterValue--;
        updateCounterDisplay();
    }     
}

function resetButton(){
    counterValue = 0;
    updateCounterDisplay();
}