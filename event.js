import fs from "fs";

// setTimeout(() => {
//     console.log("Timeout");
// }, 1000);

// fs.readFile("intro.txt","utf8", (error , data) => {
//       console.log("File read");
// })

// setInterval(() => {
//     console.log("set Interval after 5ms");
// }, 500);

// setImmediate(() => {
//     console.log("Immediate");
// })

fs.readFile("intro.txt", "utf8", (err, data) => {
    console.log("File read");
    setTimeout(() => {
        console.log("Timeout");
    }, 1000)
    setImmediate(() => {
        console.log("Immediate");
    })
});