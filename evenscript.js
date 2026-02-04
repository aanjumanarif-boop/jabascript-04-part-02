// console.log('hello world4');
// document.getElementById('paragraph').innerHTML = 'hello world!';

// let number1 = 50;
// let number2 = 40;

// let result = number1+number2;
// console.log(result);
// document.getElementById('result').innerHTML = result;

function sum(){
let number1;
let number2;

number1 = document.getElementById('number1').value;
number2 = document.getElementById('number2').value;
 let number1Converted = parseFloat(number1);
 let number2Converted = parseFloat(number2);

// console.log("number1="+number1);
// console.log("number2="+number2);

let result = number1Converted+number2Converted;
// console.log("result="+result);


 document.getElementById('sumResult').innerHTML= 'the result is =' +result;



}











