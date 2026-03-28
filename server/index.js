import { createServer } from "http";
import { Server } from "socket.io";
import ScoreManager from "./scoreManager.js";

const httpServer = createServer();
const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:5173",
  },
});

io.on("connection", (socket) => {
  const broadcastScores = () => io.emit("playerScores", ScoreManager.getAll());
  // Initial Sync
  socket.emit("playerScores", ScoreManager.getAll());

  // Event Listeners
  socket.on("score", (data) => {
    ScoreManager.add(data, socket.id);
    broadcastScores();
  });

  socket.on("remove", (idx) => {
    ScoreManager.remove(idx);
    broadcastScores();
  });

  socket.on("update", (id, data) => {
    ScoreManager.update(id, data);
    broadcastScores();
  });
});

httpServer.listen(3000, () => {
  console.log("server is connected");
});
