let a;
let b;
let operator;


function add(a,b){
    return a+b;
}

function mulitply(a,b){
    return a*b;
}

function subtract(a,b){
    return a-b;
}

function divide (a,b){
    return a/b;
}

function remainder (a,b){
    return a%b;
}

function operate (a,b,operator){
    switch(operator){
        case '+' : return add(a,b);
        break;
        case '-' : return subtract(a,b);
        break;
        case 'X' : return mulitply(a,b);
        break;
        case '/' : return divide(a,b);
        break;
        case '%' : return remainder(a,b);
        default :
        return "you are wrong";
    }
}


let input = document.querySelector('div input');
let div = document.querySelector('.display');
let Clearbtn = document.querySelector('#clrbtn');
let result = document.querySelector('#result');
let modulo = document.querySelector('#modulo');
let back = document.querySelector('#back');
let maincontainer = document.querySelector('#main-container');
console.log(maincontainer);


// Display logic for input
let i = 0;
let array = [];
div.addEventListener('click',(evt) => {
     if (evt.target.tagName !== 'BUTTON') return;

    let target = evt.target;
    // let target = evt.target;

    input.value += `${target.innerText}`;
    array.push(target.innerText);
    console.log(array);
})  


// clear button logic
Clearbtn.addEventListener('click',(evt) => {
    input.value = '';
    array = [];
})


// result button logic
let array_opertaor = ['+','-','X','/','%']
result.addEventListener('click', (evt) => {

    // operator index logic
    let operator_index = array.findIndex((item, index) => {
    return array_opertaor.includes(item) && 
           index !== 0 && 
           array[index - 1] !== '+' &&
           array[index - 1] !== '-' &&
           array[index - 1] !== 'X' &&
           array[index - 1] !== '/' &&
           array[index - 1] !== '%';
    });
  

    
    
    if(operator_index == -1 ) return;

    // input number increasing logic
    let num1 = '';
    for(let i=0;i<operator_index;i++){
        num1 += array[i];
    }
    console.log(num1);
    let num2 = '';
    for(let i=operator_index+1;i<array.length;i++){
        num2 += array[i];
    }
    console.log(num2);
    //result logic
        let a = parseFloat(num1);
        let operator =`${array[operator_index]}`;
        let b = parseFloat(num2);
        // input.value = operate(a,b,operator).toFixed(2);
        input.value = operate(a,b,operator);
        array = [];
        let temp = input.value.split('');
        array.push(...temp);
        
})



// modulou logic
modulo.addEventListener('click',(evt) => {
    let target = evt.target;
    input.value += `${target.innerText}`;
    array.push(target.innerText);
})


//back button logic
back.addEventListener('click',(evt) => {
    let temp = input.value;
    let newstr = temp.slice(0,-1);
    input.value = newstr;
    array.pop();
})


// for multiple operators
maincontainer.forEach( item => {
   
    item.addEventListener('click',(evt) => {

    // newline added
    if (evt.target.tagName !== 'BUTTON') return;
    let operatorsFound = array.filter(item => array_opertaor.includes(item));

    let totalOperators = operatorsFound.length;
    let secondOperator = operatorsFound[1];
    console.log(operatorsFound);
    console.log(totalOperators);
    console.log(secondOperator);
    if( totalOperators <= 1 ) return ;
    else if( totalOperators > 1 ) {
   
    // operator index logic
    let operator_index = array.findIndex((item, index) => {
    return array_opertaor.includes(item) && 
           index !== 0 && 
           array[index - 1] !== '+' &&
           array[index - 1] !== '-' &&
           array[index - 1] !== 'X' &&
           array[index - 1] !== '/' &&
           array[index - 1] !== '%';
    });
    
    
    if(operator_index == -1 ) return;

    // input number increasing logic
    let num1 = '';
    for(let i=0;i<operator_index;i++){
        num1 += array[i];
    }
    console.log(num1);
    let num2 = '';
    for(let i=operator_index+1;i<array.length;i++){
        num2 += array[i];
    }
    console.log(num2);
    //result logic
        let a = parseFloat(num1);
        let operator =`${array[operator_index]}`;
        let b = parseFloat(num2);
        input.value = operate(a,b,operator)+secondOperator;
        array = [];
        let temp = input.value.split('');
        array.push(...temp);

}
})
})


