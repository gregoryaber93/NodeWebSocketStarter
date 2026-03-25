import WebSocket, { WebSocketServer } from "ws";
import { IncomingMessage } from "http";

const PORT = 4000;

const wss = new WebSocketServer({ port: PORT });

wss.on("connection", (ws: WebSocket, req: IncomingMessage) => {
  const clientIp = req.socket.remoteAddress;

  ws.send(
    JSON.stringify({
      type: "welcome",
      message: "Welcome to the WebSocket server!",
      timestamp: new Date().toISOString(),
    })
  );

  wss.clients.forEach((client) => {
    if (client !== ws && client.readyState === WebSocket.OPEN) {
      client.send(
        JSON.stringify({
          type: "broadcast",
          message: "do wszystkich juz połączonych klientów",
          timestamp: new Date().toISOString(),
        })
      );
    }
  });

  ws.on("message", (data: Buffer) => {
    const message = data.toString();
    try {
      const parsedMessage = JSON.parse(message);
      ws.send(
        JSON.stringify({
          type: "echo",
          originalMessage: parsedMessage,
          receivedAt: new Date().toISOString(),
          message: `Server received: ${JSON.stringify(parsedMessage)}`,
        })
      );
    } catch (e) {
      //todo
    }
  });

  ws.on("close", () => {
    console.log("Client disconnected");
  });

  ws.on("error", (error) => {
    console.error("WebSocket error:", error);
  });
});

wss.on("error", (error) => {
  console.error("Server error:", error);
});

process.on("SIGINT", () => {
  console.log("\nShutting down WebSocket server...");
  wss.close(() => {
    console.log("Server closed");
    process.exit(0);
  });
});
