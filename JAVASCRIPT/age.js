//age calculator
 const readline = require('readline');
 const rl = readline.createInterface({
   input: process.stdin,
   output: process.stdout
 });
 rl.question('Enter your birth year: ', (birthYear) => {
   const currentYear = new Date().getFullYear();
   const age = currentYear - parseInt(birthYear);
   console.log("Your age is: " + age);
   rl.close();
 });