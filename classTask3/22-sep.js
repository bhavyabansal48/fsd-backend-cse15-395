const express = require("express");
const student=require("./student.json");
const server = express();

server.get("/", (req, res) => {
    console.log("GET method called");
    res.json(student);
});

server.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});