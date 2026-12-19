console.log("============== Loops =========== ")

// for (let i = 0; i<=5; i++){
//     console.log("Fida Hussain");
// }

// calculate sum from 1 -5
let sum ;// a variable has been created but never initialized means it has undefined type
console.log(sum);
console.log("Type of sum when it is not initialized: ",typeof sum)

for (let i = 1; i<=5; i++ ){
    sum = sum+i
}
console.log("Sum: ",sum);
console.log("Type of sum when added numbers to it: ",typeof sum)


let love = true
let years = 0
while (love === true && years <10){
    console.log(years,": Fida loves you, H");
    years = years+1
}



do {
    console.log("Doooo");
}while(love = false){
    console.log("WHILE");
}