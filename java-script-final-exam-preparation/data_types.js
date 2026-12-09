// 1. Numbers
// let age = 22;
let price = 99.50;
let temperature = -5;

// console.log('Integers: ',age);
console.log("Decimal/floating point: ",price);
console.log('Signed numbers: ',temperature);

// 2. Strings and backticks
// Backticks allow us to insert variables using ${}
let name = "Ali";
let city = 'Sukkur';
let message = `Welcome to ${city}, ${name}!`;

console.log(message);

let example = 'This is how backticks allow us to use variable insides strings'
console.log(`Backticks: ${example}`);

// 3. Boolean
// 1 --> True
// 2 --> False

let isPassed = false;
let isFailed = true;

if (!isPassed){
    console.log("You have passed the exam! 😃");
}else if (isFailed){
    console.log("You are failed 🙍");
}
let marks = 75;

console.log("Passed coz marks are greater than 50: ",marks >= 50);


// 4. The typeof operator
console.log("Type of '25': ",typeof 25);
console.log("Type of 'Hello': ",typeof "Hello");
console.log("Type of 'true': ",typeof true);


// 5. Type Conversion
// A. Explicit type conversion
let x = "50";

// let result = Number(x);

// console.log("Number ",result);
// console.log("'50' converted into : ",typeof result);
// String converesion
let age = 22;

let result = String(age);

console.log('Number converted into string: ',result);
console.log("Number to string conversion: ",typeof result);


// Boolean conversion
let num = 1;
console.log("Conversion of '1' into true: ",Boolean(num));


num = 0;
console.log("Conversion of '0' into false: ",Boolean(num));

// B. Implicit conversion
console.log("Implicit Conversion");

let ans = ("5" + 2); // '+' it implicit convert 2 into a string and concatenate it with string
console.log(ans, '  ', typeof ans);

ans =("5" - 2) // '-' convert 5 into a number  and perform subtraction
console.log(ans, '  ', typeof ans);

ans = "5" * 2 // convert 5 into number and perform multiplication
console.log(ans, '  ', typeof ans);

ans = ("5" / 2) // convert 5 into number and perform division
console.log(ans, '  ', typeof ans);

let num1 = "8";
let num2 = 2;

console.log("ONLY '+' CONCATENATE THE STRING AND A NUMBER, OTHER OPERATORS CONVERT NUMERICAL STRiNG INTO NUMBER");

console.log('Plus concatenate a number and an string',num1+num2); // "82"
console.log(num1-num2); // 6
console.log(num1*num2); // 16
console.log(num1/num2); // 4


// Null & Underfined
let a;
let b = null;

console.log("'a' is undefined: ",a); // undefined
console.log("'b' is null it has nothing inside: ",b); // null
console.log(a); // undefined
console.log(b); // null

