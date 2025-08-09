//operators


console.log(20+30-10*2);

//divide multiply left to right
//add sub left to right

//modules gives reminder

console.log(20%3);

// ++ incriment operator , -- decrement operator
// sum++ post incriment , sum-- post decrement
// ++sum pre increment , --sum pre decrement

// ++ incriment operator

let sum = 20;
sum++;
console.log(sum); // 21

//-- decrement operator

let sum1 = 20;
sum1--;
console.log(sum1); // 19

//Assignment operators

let x = 20;
x+=10;  // x = x+10;
console.log(x);

let y = 20;
y-=10;  // y = y-10;
console.log(y);

// comperision operators
// number to number

let a1 = 1;
let a2 = 2;
console.log(a1==a2); //both are equal?
console.log(a1>a2); //a1 greater than a2?
console.log(a1<a2); //a2 greater than a1?

// == both are equal
// > greater than , < less than
// <= less than equal to , >= greater than equal to

let num = 10;
let str = "10";
console.log(num==str) //true // javascript will automaticly convert typeof string into number while comparision.

// === type check , then compare the value
console.log(num===str);

// Null == undefined // true
// Null === undefined // false because type check
// Null can only be equal to undefined ==

// logical operators

// && both statements should be true

let age = 18;
let money = 420;
console.log(age>17&&money>200)

// || only one statement should be true for true value
console.log(age>20||money>300) // true