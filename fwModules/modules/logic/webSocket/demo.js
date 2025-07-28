import { WebSocketClient } from "./WebSocketClient.js";
import { DemoEventHandler } from "./DemoEventHandler.js";

WebSocketClient.setHandler(DemoEventHandler);
WebSocketClient.connect();
