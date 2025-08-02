const redslider=document.getElementById("redslider");
const greenslider=document.getElementById("greenslider");
const blueslider=document.getElementById("blueslider");

const redValueSpan=document.getElementById("redvalue");
const greenValueSpan=document.getElementById("greenvalue");
const blueValueSpan=document.getElementById("bluevalue");

const colorBox=document.getElementById("colorbox");
const copyButton=document.getElementById("copybutton");
const inputTypeRGBValue=document.getElementById("inputtype");

redslider.addEventListener('input',updateColor);
greenslider.addEventListener('input',updateColor);
blueslider.addEventListener('input',updateColor);
copyButton.addEventListener('click',copyRGBValue);


function updateColor() {

    const redValue=redslider.value;
    const greenValue=greenslider.value;
    const blueValue=blueslider.value;

    // console.log(redValue,greenValue,blueValue);

    const rgbColor=`rgb(${redValue},${greenValue},${blueValue})`
    console.log(rgbColor);

    colorBox.style.backgroundColor=rgbColor;
    redValueSpan.textContent=redValue;
    greenValueSpan.textContent=greenValue;
    blueValueSpan.textContent=blueValue;

    inputTypeRGBValue.textContent=rgbColor;
}
updateColor();

function copyRGBValue() {
    const redValue=redslider.value;
    const greenValue=greenslider.value;
    const blueValue=blueslider.value;

    const rgbColor=`rgb(${redValue},${greenValue},${blueValue})`
    navigator.clipboard.writeText(rgbColor)
        .then(()=>{
            alert("RGB Color Value copied to clipboard:"+rgbColor);
        })
        .catch((error)=>{
            console.log("Failed to copy RGB Value : ",error);
        });
}




