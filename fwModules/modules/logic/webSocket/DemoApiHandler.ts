import { WebSocketServer } from "./WebSocketServer.ts";

export class DemoApiHandler {
  static enterRoom(ws) {
    WebSocketServer.send(ws, "enterRoom");
  }
}
