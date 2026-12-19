let a = 10;
let b = 5;

console.log(a > b);  // true
console.log(a < b);  // false
console.log(a === b); // false

// Loose equality: ==
console.log("LOOSE EQUALITY");

console.log(5 == "5");       // true
console.log(10 == "10");     // true
console.log(1 == true);      // true
console.log(0 == false);     // true


// Strict equality: ===
console.log("STRICT EQUALITY");
console.log(5 === "5");      // false
console.log(10 === 10);      // true
console.log(1 === true);     // false: coz the types are not the same
console.log(0 === false);    // false:  coz the types are not the same

// != vs !==
console.log("!= vs !==");

console.log(10 != "10");    // false
console.log(10 !== "10");   // true

console.log(5 != 5);       // false
console.log(10 !== 5);      // true



// Comparing strings and mixed types
console.log("Comparing strings and mixed types");

console.log("apple" < "banana"); // true
console.log("10" < "2");         // true: javascript check the first digit and decides the greater and less

/*

When one value is a number and the other is a numeric string, JavaScript generally converts the string to a number for relational comparison.
*/
console.log("Comparing numeric strings and numbers");

console.log(10 > "2");  // true
console.log(10 < "20"); // true

console.log("Type of underfined: ",typeof undefined);
console.log("Type of null: ",typeof null);

// null and undefined
console.log(null == undefined);   // true
console.log(null === undefined);  // false: their data type differ

//data type of null is OBJECT
// data type of undefined is underfined

