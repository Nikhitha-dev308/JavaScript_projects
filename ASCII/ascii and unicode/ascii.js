function detectCharacter(){
    const characterInput=document.getElementById("characterInput");
    const result=document.getElementById("result");

    const Character = characterInput.value;
    if(isASCII(Character)){
    result.innerText = 'The Entered Character is an ASCII Character';
}else{
    result.innerText = 'The Entered Character is a UNICODE Character';

}
}

function isASCII(Character){
    return Character.charCodeAt(0)<=127;
}