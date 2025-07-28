import { upgradeWebSocket } from "@hono/hono/deno";

export class ApiHandler {
  static enterRoom(ws) {
    ws.send(JSON.stringify({ eventName: "enterRoom" }));
  }
}

export class WebSocketServer {
  static route() {
    return upgradeWebSocket(() => {
      return {
        onMessage: (event, ws) => {
          const data = JSON.parse(event.data);
          if (typeof ApiHandler[data.apiName] === "function") {
            ApiHandler[data.apiName](ws, data?.params);
          } else {
            console.error("Invalid API");
          }
        },
        onClose: () => {
          console.log("Connection closed");
        },
      };
    });
  }
}
