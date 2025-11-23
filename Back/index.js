import express from "express";
import { Server } from "socket.io";
import { createServer } from "http";
import cors from "cors";
const app = express();
const PORT = 3000;
app.use(cors());
const server = createServer(app);

const io = new Server(server, {
    cors: {
        // allow all origins for local development; tighten this in production
        origin: "*",
        methods: ["GET", "POST"]
    }
});

io.on("connection", (socket) => {
    console.log(`User connected: ${socket.id}`);
    // send a test message to client on connection
    socket.emit('welcome', 'Hello from server');

    //for brodadcasting messages to all clients except sender
    //socket.broadcast.emit('welcome', socket.id + ' has joined the chat');

    // listen for a test message from the client
    socket.on('message', (msg) => {
        console.log('Received from client:', msg);
    });
});
app.get('/', (req, res) => {
    res.send('Server is running');
});


server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})