const fs = require('fs');

fs.mkdir("newfolder/newfolder2", { recursive: true }, (err) => {
    if (err) {
        console.error(err);
        return;
    }
    console.log("Directory created successfully");

    fs.writeFile("newfolder/hello.txt", "Hello, world!", (err) => {
        if (err) {
            console.error(err);
            return;
        }
        console.log("File created successfully");
    });

    fs.readdir("newfolder", (err, files) => {
        if (err) {
            console.error(err);
            return;
        }
        console.log("Files in newfolder:", files);
    });
});