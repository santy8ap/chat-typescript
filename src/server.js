// server.js
import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 3001 });

wss.on("connection", (ws) => {
  console.log("✅ Cliente conectado");

  ws.on("message", (message) => {
    console.log("📩 Mensaje recibido:", message.toString());
    ws.send(`Servidor recibió: ${message}`);
  });

  ws.on("close", () => console.log("❌ Cliente desconectado"));
});

console.log("🧠 Servidor WebSocket escuchando en ws://localhost:3001");
