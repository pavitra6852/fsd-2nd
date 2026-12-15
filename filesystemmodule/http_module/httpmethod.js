import http from 'http';
import fs from 'fs'

const homePage = fs.readFileSync("config.json", "utf-8")
const server = http.createServer((req, res) =>{
    console.log("server created")
    res.end("Welcome from Server")

    //  res.statusCode = 200;
    //  res.setHeader("Content-type", "text/plain")

     res.writeHead(404, {
        "Content-Type": "text/html",
        "custom-header": "Hello ECE"
    })
     res.end("Welcome from server")

     fs.readFile("config.json" , "utf-8" , () => {
        if (req.url === "/" ) {
           res.end("home page")
    }  else if(req.url === "/config") {
                res.end(JSON.stringify(data))
              } 
        else {
            res.end("page do not exists")
        }
    })
    
})


server.listen(3000, "127.0.0.1", () => {
    console.log("Server is running...");
});
