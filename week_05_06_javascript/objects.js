student = {
    name: "Fida Hussain",
    age: 23,
    section: "A",
    CMS: '0157'
}

// console.log(student);
// console.log("Key: ",Object.keys(student));
// console.log("values: ",Object.values(student));

// Using Object.entries()
for (const [key, value] of Object.entries(student)) {
    console.log(`${key}: ${value}`);
}
