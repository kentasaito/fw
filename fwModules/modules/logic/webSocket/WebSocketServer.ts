import { upgradeWebSocket } from "@hono/hono/deno";

export class WebSocketServer {
  static route() {
    return upgradeWebSocket(() => {
      return {
        onMessage: (event, ws) => {
          console.log(`Message from client: ${event.data}`);
          ws.send("Hello from server!");
        },
        onClose: () => {
          console.log("Connection closed");
        },
      };
    });
  }
}
