// Datatypes
// Primitive Datatypes
// primitive datatypes are immutable;  // immutable = Can't be changed
// non-primitive datatypes are mutable;

// number

let num = 20;
console.log(num);
console.log(typeof num);


// string

let str = "Hello World"
console.log(str);
console.log(typeof str);

// backtick

let str2 = 50;
console.log(`the price of tomato is ${str2}`)

// Boolean

let Do_you_follow_Viratkohli = true;
console.log(Do_you_follow_Viratkohli);
console.log(typeof Do_you_follow_Viratkohli);

// undefined

let followers;
console.log(followers);

// null

let bank_balance = null;
console.log(bank_balance);
console.log(typeof bank_balance);  // the type of null is object.

// Bigint

let bign = 47684584584538945454n;
console.log(bign);
console.log(typeof bign);  //used for store big value.

// non-primitive data types

//array


let arr = [20, 30, 40, 50, "hello"];
console.log(arr);
console.log(typeof arr); //object

//object
//key : value


let obj = {
   User_name : "Hakam",
   Account_number : 45745674,
   Balance : 500
}
console.log(obj);
console.log(typeof obj); //object

// Function


let fun = function(){
    console.log("Hello coder Army");
    return 10;
}
console.log(fun()); // For print the value of return
console.log(typeof fun); // Function

//Type conversion
//string to number


let account_balance = "500";
let num1 = Number(account_balance); // used for convert one type to another for example string to number
console.log(num1);
console.log(typeof num1); // number

//number to string

let str1 = 20;
console.log(String(str1));
console.log(typeof str1); //number

