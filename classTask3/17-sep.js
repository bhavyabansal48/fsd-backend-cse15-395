// using nodemon.js built in a http module creayte an http server that runs on port 3000 and returns a json response for every request containing name and id as key value pairs.
 const  http =require( "http");
 const server = http.createServer((req, res) => {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ name: "sachin", id: 1 }));
    });
    server.listen(3000, () => {
        console.log("server is running on port 3000");
    });