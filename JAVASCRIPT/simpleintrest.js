//simple intrest calculator
let principal = 1000; // Principal amount
let rate = 5; // Annual interest rate in percentage 
let time = 3; // Time in years

let simpleInterest = (principal * rate * time) / 100;
console.log("The simple interest is: " + simpleInterest);
console.log("The total amount after " + time + " years is: " + (principal + simpleInterest));