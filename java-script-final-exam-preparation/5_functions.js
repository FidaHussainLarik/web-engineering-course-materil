// // const add = (a,b) => a+b


// const print_numbers = (n) => {
//     for (let i = 1; i<=n; i++){
//         console.log(i);
//     }
// }
// // print_numbers(10)


// const add = (a, b) => {
//     return a + b;
// };

// let sum = add(2,3)
// console.log("Sum of 2 and 3: ",sum);

// // console.log("Summation from arrow function: ",sum);


// Returning object from function
const getStudent = () => ({
    name: "Fida",
    age:  23
});

// console.log(getStudent());

// Default parameters
function greet(name,message = ', you are Welcome' ) {
    console.log(name, message);
}

// greet("Ali");

// Rest parameters

function sum_series(...numbers){
    let total = 0

    for(let n of numbers){
        total = total+n
    }
    return total
}
let total = sum_series(1,2,3,4,5)
// console.log("Output of rest function: ",total);

const arr = [1,2,3]
// console.log(...arr);



function greet(name) { // greet is passed to processUser(greet){callback('FIDA') means greet('FIDA')} greet will be executed and print hello FIDA
    console.log("Hello " + name);
}

function processUser(callback) {
    callback("FIDA");
}

// processUser(greet);
// console.log(null);

function add(...numbers) {
    return numbers.length;
}

let answer = add(1,2,3,4,10)
// console.log(answer);





