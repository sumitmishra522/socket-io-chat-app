const express = require("express")

const http = require("http")

const {Server} = require("socket.io")

const app = express()

const server = http.createServer(app);

const io = new Server(server);

// serve static file

app.use(express.static("public"));
io.on("connection", (socket) => {
    console.log("A user connected", socket.id)

    // Listen for chat messages 
    socket.on("chat message", (msg) => {
        // send message to everyone
        io.emit("chat message", msg)
    })
   
    socket.on("disconnect", () => {
        console.log("A user disconnected", socket.id)
    })
})

const PORT = 5000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});