var name = "Ali";
let age = 22;
const country = "Pakistan";

/* 
understanding let:
    - Used to declare a variable.
    - Its value can be changed.
    - It can be declared again in a different block.
*/
let marks = 70;

marks = 85;

console.log('You scored: ',marks," marks");

const pi = 3.14;

console.log("Constant varaible: ",pi);

// Scope of var, let and const
{
    let a = 10;
    const b = 20;
    var c = 30;
}

console.log('Var is not a block scope variable: ',c);
console.log(a);
console.log(b);