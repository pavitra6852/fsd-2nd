const fs = require('fs');

fs.writeFile("newfile.txt", "Hello node.js")

const data = fs.readFileSync("notes.txt")
console.log(`read data: ${data}`)

fs.appendFile("newfile.txt" , "ECE-A")

