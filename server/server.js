import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});

// socket.id -> username
const users = new Map();

io.on("connection", (socket) => {
  console.log(" Connected:", socket.id);

  socket.on("join", (username) => {
    users.set(socket.id, username);``
    socket.broadcast.emit("user-joined", username);
  });

  socket.on("send-msg", (message) => {
    const username = users.get(socket.id);
    io.emit("receive-msg", { username, message });
  });

  socket.on("disconnect", () => {
    const username = users.get(socket.id);
    if (username) {
      socket.broadcast.emit("user-left", username);
      users.delete(socket.id);
    }
    console.log(" Disconnected:", socket.id);
  });
});

server.listen(5000, () =>
  console.log(" Server running on http://localhost:5000")
);
