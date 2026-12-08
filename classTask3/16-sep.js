// Using nodemon.js built in evenets module,create an eventemitter . register multiple listeners for a response event the emit the event 
// by passing name and id as arguments and display in the console.

const http=require("http");
const EventEmitter = require("events");
const myEmitter = new EventEmitter();
myEmitter.on("response", () => {
    console.log("data recieved ");
});
myEmitter.on("response", () => {
    console.log("some other logic here");
});
myEmitter.on("response", (name, id) => {
    console.log(`data recieved name is ${name} and id is ${id}`);
});
myEmitter.emit("response", "sachin", 1);