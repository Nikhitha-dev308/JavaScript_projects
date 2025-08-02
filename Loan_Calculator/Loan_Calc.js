function calculateLoan(){
    const loanAmount=parseFloat(document.getElementById("loanAmount").value);
    const interestRate=parseFloat(document.getElementById("InterestRate").value);
    const loanTerm=parseFloat(document.getElementById("loanTerm").value);

    if(isNaN(loanAmount || isNaN(interestRate) || isNaN(loanTerm))){
        showError('Please Enter a valid Number for all Fields');
        return;
    }

    const monthlyInterest = interestRate / 100 / 12;
    const totalPayments = loanTerm;
    const monthlyPayment = (loanAmount * monthlyInterest)/(1-Math.pow(1 + monthlyInterest, -totalPayments));
    const totalInterest = (monthlyPayment * totalPayments) - loanAmount;

    displaytResult(monthlyPayment,totalInterest);

}

function displaytResult(monthlyPayment,totalInterest){
    const resultDiv = document.getElementById("result");

    resultDiv.innerHTML=`
    <p><strong>Monthly Payment : ${monthlyPayment.toFixed(2)}</strong></p>
    <p><strong>TOtal Interest : ${totalInterest.toFixed(2)}</strong></p>
    
    `;

}

function showError(message){
    const resultDiv = document.getElementById("result");
    resultDiv.innerHTML=`<p class="error">${message}</p>`;
}

document.getElementById("calculateBtn").addEventListener("click",calculateLoan);