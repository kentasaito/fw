import { upgradeWebSocket } from "@hono/hono/deno";

export class WebSocketServer {
  static setHandler(handler) {
    this.handler = handler;
  }

  static route() {
    return upgradeWebSocket(() => {
      return {
        onMessage: (event, ws) => {
          const data = JSON.parse(event.data);
          if (typeof this.handler[data.apiName] === "function") {
            this.handler[data.apiName](ws, data?.params);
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

  static send(ws, eventName, params = {}) {
    ws.send(JSON.stringify({ eventName, params }));
  }
}
