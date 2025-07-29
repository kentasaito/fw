import { WebSocketServer } from "./WebSocketServer.js";

export class DemoApiHandler {
  static enterRoom(ws) {
    WebSocketServer.send(ws, "enterRoom");
  }
}
