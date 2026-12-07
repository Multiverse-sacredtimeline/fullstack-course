let a=8;
let b=12;
console.log("Before swapping: a = " + a + ", b = " + b);

a=a+b;
b=a-b;
a=a-b;
console.log("After swapping: a = " + a + ", b = " + b);