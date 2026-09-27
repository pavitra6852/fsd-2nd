import http from 'http';
import fs from 'fs';

const homePage = fs.readFileSync("home.html", "utf-8");
const server = http.createServer((req, res) => {
    console.log('Hello World');
    console.log(req.url);
    // res.end("Hello World");
    if(req.url === "/") {
        res.end(homePage.replace("{{%content%}}", "Home Page Content"));
    } else if(req.url === "/about") {
        res.end(homePage.replace("{{%content%}}", "About Page Content"));
    } else if(req.url === "/contact") {
        res.end(homePage.replace("{{%content%}}", "Contact Page Content"));
    }
});

server.listen(3000, "127.0.0.1", () => {
    console.log("Server is running...");
});