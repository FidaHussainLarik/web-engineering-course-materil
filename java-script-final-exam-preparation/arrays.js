let fruits = ["Apple", "Mango", "Banana"];

console.log(fruits);

// add element at the end
fruits.unshift('Pine apple🍍')
fruits.push("🍇")

console.log(fruits);


// console.log(typeof fruits[fruits.length-1]);

// add elements at beggining
fruits.unshift(10)
console.log(fruits);
// console.log(typeof fruits[0]);

let are_healthy = true

// add elements at beggining
fruits.unshift(are_healthy)
console.log(fruits);
// console.log(typeof fruits[0]);



// Remove elements from start
fruits.shift()
console.log(fruits);
