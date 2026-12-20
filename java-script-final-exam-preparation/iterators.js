let marks = [1,2,3,4,5];

// console.log("Only prints the array");
// FOR EACH ()
// marks.forEach(mark => {
//     console.log(mark);
// });


// MAP()
marks = marks.map(function(mark){
    return mark*2
})


let students = ["ali", "ahmed", "sara"];
// names.map(function(student){
//     console.log(student.toUpperCase());
// })
let names = ["ali", "ahmed", "sara"];

const updated_names = names.map(name => name.toUpperCase())
// console.log((updated_names));


// FILTER()

const scores = [45, 80, 32, 90, 65];

const passed = scores.filter(mark => mark >= 50);

// console.log(passed);

// console.log(scores);

// FIND() --> Finds the fisrt matching element from an array
const roommates = ['Tahir','Sarmad','Nazeer','Fida']
const tahir = roommates.find(name => name === 'Tahir')
// console.log(tahir);
// console.log(typeof tahir); // string


let numbers = [10, 20, 10, 40];

// console.log(numbers.find(n => n > 20));
// console.log(numbers.filter(n => n > 20));
// console.log(typeof numbers.filter(n => n > 20));


// console.log(typeof numbers.find(n => n > 20));


// findIndex() --> give index of first element which holds ondition true
let indx =  numbers.findIndex(mark => mark >= 60)
// console.log(typeof indx);
// console.log(indx);

numbers = [1,2,3,4,50]
const total = numbers.reduce(function(sum,num){
    sum = sum+num;
    return sum
},0)
// console.log(total);


const max_num = numbers.reduce((max,num) => {
    if(max < num){
        max = num
    }
    return max
},numbers[0])

// console.log(max_num);

// at least one element matches condition
let pass = numbers.some(mark => {return mark > 40})

// console.log('Passed: ',pass);

// All elements should satisfy condition
let all_match = numbers.every(mark => {return mark>0})
// console.log('numbers > 0: ',numbers);

// console.log(all_match);

numbers = [100, 20, 3, 40];

numbers.sort((a,b) => a-b);
console.log(numbers);

numbers.sort((a,b) => b-a);




