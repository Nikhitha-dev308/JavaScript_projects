document.getElementById("bmiform").addEventListener('submit',function(e){
    e.preventDefault();

    const gender = document.getElementById('gender').value;
    const age = parseInt(document.getElementById('age').value);
    const heightFeet = parseInt(document.getElementById('heightFeet').value);
    const heightInches = parseInt(document.getElementById('heightInches').value);
    const weight = parseFloat(document.getElementById('weight').value);


    if(gender && age && heightFeet && heightInches && weight){
        const height = ((heightFeet*12) + heightInches) * 0.0254;
        const bmi = weight/(height *height);
        const resultELement = document.getElementById('result');

        let category = ''
        if(bmi < 18.5){
            category='UnderWeight';
        }else if(bmi >= 18.5 && bmi < 24.9){
            category='Normal Weight';
        }else if(bmi >= 25 && bmi < 29.9){
            category='Over Weight';
        }else{
            category='Obese';
        }

        let resultMessage='Your BMI: '+bmi.toFixed(2)+'<br>';
         resultMessage += 'Category: ' +category;

        resultELement.innerHTML = resultMessage;



    }

});