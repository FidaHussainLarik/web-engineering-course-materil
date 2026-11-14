const accountId = 123;
let accountEmail = "fida@gmail.com"
var accoutPass = "123"
// Var is old fationed and face block level issue
var accountCity = "Pir Jo Goth"
// accountId = 1234

// Uninititlized let var has undefined value at the beggining
let accoutState 


// Const can not re-initialized/redeclared
/*
console.log("Account ID: ",accountId)
console.log("Account Email: ",accountEmail)
console.log("Account Password: ",accoutPass)
console.log("Account City: ",accountCity)
*/

// Print details in a tabular format
console.table([accountId, accountEmail, accoutPass, accountCity, accoutState])


