const { Server } = require("socket.io");

let io;

const initSocket = (server) => {
  io = new Server(server);

  io.on("connection", (socket) => {
    console.log("Client connected");
    socket.on("disconnect", () => {
      console.log("Client disconnected");
    });
  });

  return io;
};

// call this inside functions, not at module load: io only exists after the server starts
const getIO = () => {
  if (!io) throw new Error("Socket.io not initialized");
  return io;
};

module.exports = { initSocket, getIO };
