const http = require("http");
const { Server } = require("socket.io");
const path = require("path")
const fs = require("fs")

const server = http.createServer((req, res)=>{
    let p = path.join(__dirname, "index.html")
    let file = fs.readFileSync(p, "utf-8")
    res.end(file)
});

const io = new Server(server);
io.on("connection", (socket) => {
    console.log("User connected");

    io.on("connection", (socket) => {

    socket.on("start", (data) => {
        socket.broadcast.emit("start", data);
    });

    socket.on("draw", (data) => {
        socket.broadcast.emit("draw", data);
    });

    socket.on("end", () => {
        socket.broadcast.emit("end");
    });

});
});

server.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});