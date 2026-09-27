const fs = require('fs');

fs.writeFile("newfile.txt", "Hello node.js", (err) => {
    console.log("File written successfully");
});

fs.readFile("notes.txt", "utf8" , "ECE-A" , (err, data) => {
    if (err) {
        console.error("Error reading file:", err);
        return;
    }
    console.log(`Read data: ${data}`)
});

const updateData = "ECE-A";
fs.appendFile("newfile.txt", updateData , (err) => {
    if (err) {
        console.error(err);
        return;
    }
    console.log("Data appended successfully");
});

fs.rm("newfile.txt", (err) => {
    if (err) {
        console.error(err);
        return;
    }
    console.log("File removed successfully");
});