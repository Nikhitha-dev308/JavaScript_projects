const containerEl = document.querySelector(".container");

for(let i=0;i<50;i++){
    const colorContainerEl = document.createElement("div");
    colorContainerEl.classList.add("colorContainer");

    const colorCodeEl = document.createElement("span");
    colorCodeEl.classList.add("colorCode");
    colorContainerEl.appendChild(colorCodeEl);

    const copyButtonEl = document.createElement("button");
    copyButtonEl.innerText="Copy";
    colorContainerEl.appendChild(copyButtonEl);

    containerEl.appendChild(colorContainerEl);
    console.log(containerEl);

}

function randomColor(){
    const chars = "0123456789ABCDEF";
    const colorCodeLength = 6;
    let colorCode = "";

    for(let i=0;i<colorCodeLength;i++){
        const randomNum = Math.floor(Math.random()*chars.length);
        colorCode = colorCode+chars.substring(randomNum,randomNum+1);
    }

    return colorCode;


}

const colorContainerEls = document.querySelectorAll(".colorContainer");

generateColor();

function generateColor(){
    for(let i = 0; i<colorContainerEls.length; i++){
        const colorContainerEl =colorContainerEls[i];
        const newColorCode = randomColor();
        const colorCodeEl = colorContainerEl.querySelector(".colorCode");


        colorContainerEl.style.backgroundColor = "#" + newColorCode;
        colorCodeEl.innerText= "#" + newColorCode;
    }
}

colorContainerEls.forEach((colorContainerEl)=>{
    const copyButtonEl=colorContainerEl.querySelector("button");
    const colorCodeEl=colorContainerEl.querySelector(".colorCode");

    copyButtonEl.addEventListener("click",()=>{
    const colorCode=colorCodeEl.innerText;
    copytoClipBoard(colorCode);
});
});


function copytoClipBoard(text){
    navigator.clipboard.writeText(text)
        .then(()=>{
            alert("Copied to clipboard:"+text);
        })
        .catch((error)=>{
            console.log("Failed to Copy: ",error);
        });
}