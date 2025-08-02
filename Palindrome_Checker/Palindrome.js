
function isPalindrome(str){
    const cleanStr =str.toLowerCase().replace(/[^a-z0-9]/g,'');
    console.log(cleanStr);

    const reversedStr=cleanStr.split('').reverse().join('');
    console.log(reversedStr);
    return cleanStr === reversedStr;
}


function palindromeChecker()
{
    const inputtext=document.getElementById('inputtext');
    const result=document.getElementById('result');

    if(isPalindrome(inputtext.value)){
        result.textContent=`"${inputtext.value}" is a Palindrome`;
    }else{
        result.textContent=`"${inputtext.value}" is not a Palindrome`;

    }

    inputtext.value='';
    result.classList.add('fadeIn');
}

document.getElementById('Check').addEventListener("click",palindromeChecker);



