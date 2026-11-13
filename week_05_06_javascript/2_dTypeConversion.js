/*
Type conversion between dtypes
*/ 
console.log("\n\n\n=========================== Type Convrsion ===========================");

// let score = 33
// console.log("______________________Before Conversion______________________");
// console.log(typeof score);
// console.log(typeof(score));
// // Conversion
// score = String(score) 
// console.log("______________________After Conversion______________________");

// console.log(typeof score);
// console.log(typeof(score));


let num1  = "100"
let num2 = "100abc"
let num3 = null
let num4 = false
let num5 = true
let num6 = "Fida"

console.log("Type of { '100': }",typeof num1);
console.log("Type of { '100abc' }: ",typeof num2);
console.log("Type of { null }: ",typeof num3);
console.log("Type of { false }: ",typeof num4);
console.log("Type of { true }: ",typeof num5);
console.log("Type of { 'Fida' }: ",typeof num6);

console.log("Value Before converison");
console.log("Value of num1: ", num1);
console.log("Value of num2: ", num2);
console.log("Value of num3: ", num3);
console.log("Value of num4: ", num4);
console.log("Value of num5: ", num5);
console.log("Value of num6: ", num6);


//  conversion
// Truthy value are converted into '1' with Number()
// Nully value covert in to zero '0' using Number

num1 = Number(num1)
num2 = Number(num2)
num3 = Number(num3)
num4 = Number(num4)
num5 = Number(num5)
num6 = Number(num6)
console.log("\n\nAfter conversion\n\n");


console.log("Type of { '100': }",typeof num1);
console.log("Type of { '100abc' }: ",typeof num2);
console.log("Type of { null }: ",typeof num3);
console.log("Type of { false }: ",typeof num4);
console.log("Type of { true }: ",typeof num5);
console.log("Type of { 'Fida' }: ",typeof num6);


console.log("Value Before converison");
console.log("Value of num1: ", num1);
console.log("Value of num2: ", num2);
console.log("Value of num3: ", num3);
console.log("Value of num4: ", num4);
console.log("Value of num5: ", num5);
console.log("Value of num6: ", num6);
