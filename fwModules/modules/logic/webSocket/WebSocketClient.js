export class WebSocketClient {
  static setHandler(handler) {
    this.handler = handler;
  }

  static connect() {
    this.ws = new WebSocket("ws://localhost:8001/ws"); // 自動化すること

    this.ws.onopen = () => {
      console.log("CONNECTED");
      this.send("enterRoom");
    };

    this.ws.onclose = () => {
      console.log("DISCONNECTED");
    };

    this.ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (typeof this.handler[data.eventName] === "function") {
        this.handler[data.eventName](this.ws, data?.params);
      } else {
        console.error("Invalid API", data.eventName);
      }
    };

    this.ws.onerror = (event) => {
      console.log(`ERROR: ${event.data}`);
    };
  }

  static send(apiName, params = {}) {
    this.ws.send(JSON.stringify({ apiName, params }));
  }
}
