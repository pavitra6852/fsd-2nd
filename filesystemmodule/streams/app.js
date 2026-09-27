import fs from 'fs';

// Readable Streams 
const readStream = fs.createReadStream("input.txt", { encoding: "utf8" })


readStream.on("data", (chunk) => {
    console.log("Received " );
    console.log("Received chunk:", chunk);
})

readStream.on("end", () => {
    console.log("End of stream");
})
readStream.on("error", (err) => {
    console.error("Error occurred:", err);
})

const writeStream = fs.createWriteStream("output.txt")

writeStream.write("Hello, this is a test.\n");

writeStream.on("finish", () => {
    console.log("All data written to file.");
});

writeStream.on("error", (err) => {
    console.error("Error occurred:", err);
});

readStream.pipe(writeStream)