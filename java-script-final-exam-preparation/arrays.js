let arr = [1,2,3]

console.log("Array: ",arr);
// Add values at the end
arr.push("push always insert at the end")
arr.unshift('Add at the beginning') // add at the beggining
console.log(arr);

let removed_val = arr.shift()
console.log('first removed:  [',removed_val,']');

// console.log(typeof removed_val);
end_val = arr.pop()
console.log("last removed: [",end_val,']');
