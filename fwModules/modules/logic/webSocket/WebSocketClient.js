export class WebSocketClient {
  constructor() {
    const websocket = new WebSocket("ws://localhost:8001/ws"); // 自動化

    websocket.onopen = () => {
      console.log("CONNECTED");
      websocket.send(JSON.stringify({ apiName: "enterRoom" }));
    };

    websocket.onclose = () => {
      console.log("DISCONNECTED");
    };

    websocket.onmessage = (event) => {
      console.log(`RECEIVED: ${event.data}`);
    };

    websocket.onerror = (event) => {
      console.log(`ERROR: ${event.data}`);
    };
  }
}
