// const students = [
//     { name: "Ali", marks: 57 },
//     { name: "Ahmed", marks: 40 },
//     { name: "Sara", marks: 92 },
//     { name: "Bilal", marks: 90 }
// ];

// // Marks only
// const marksOnly = students.map(
//     function(student){
//         return student.marks
//     }
// )
// console.log("MARKS ONLY: ",marksOnly);

// console.log("------------------------------------------");
// console.log("\n-----Student Management System-------\n");
// console.log("------------------------------------------");

// // Display every student's name
// students.forEach(student => {
//     // console.log(student.name)
// }
// )

// students.forEach(function(student){
//     // console.log(student.name);
// })
// // Array containing students' names
// const namesOnly = students.map(student => {
//     return student.name
// })

// // console.log(namesOnly);
// // console.log(students);

// // Filter passed elements
// const passed = students.filter(student => {
//     return student.marks > 60
// })

// // console.log(passed);

// // Find the first student who passed
// const first_who_passed = students.find(student => {
//     return student.marks > 60
// })
// // console.log(first_who_passed);

// // Find the position of the first passing student
// const index_of_first_passed = students.findIndex(student => {
//     return student.marks > 60
// })
// // console.log("Index of first passed element: ",index_of_first_passed);


// // Calculate total marks
// const totalMarks = students.reduce((sum,student) => {
//     return sum = sum+student.marks
// },0)
// // console.log("SUM OF MARKS: ",totalMarks);


// // Check if at least one student scored 90
// const lessThn90 = students.some(student => {
//     return student.marks === 90
// })
// // console.log((lessThn90));

// // Check if all students passed

// const allPassed = students.every(student => {
//     return student.marks >= 40
// // })
// // console.log(allPassed);

// // // Sort students by marks
// // console.log(students);




const nums = [1, 2, 3];
const result = nums.map(n => {
        return n * 2
    }
)
console.log(result);
