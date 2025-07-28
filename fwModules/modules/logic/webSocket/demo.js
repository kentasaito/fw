import { WebSocketClient } from "./WebSocketClient.js";

export class DemoEventHandler {
  static enterRoom(ws) {
    console.log("You entered the room.");
  }
}

WebSocketClient.setHandler(DemoEventHandler);
WebSocketClient.connect();
