import { Hono } from "@hono/hono";
import { serveStatic } from "@hono/hono/deno";
import { Fw } from "./Fw.js";
import { upgradeWebSocket } from "@hono/hono/deno";
import { WebSocketServer } from "./modules/logic/webSocket/WebSocketServer.ts";

const app = new Hono();
const webSocketServer = new WebSocketServer();

class C {
  static f = upgradeWebSocket((c) => {
    return {
      onMessage(event, ws) {
        console.log(`Message from client: ${event.data}`)
        ws.send('Hello from server!')
      },
      onClose: () => {
        console.log('Connection closed')
      },
    }
  })
}

app.get('/ws', C.f)


app.get("/favicon.ico", (c) => c.body(null, 204));
app.get("/static/*", serveStatic({ root: "./" }));
app.get("/modules/*", serveStatic({ root: "./" }));
app.get(
  "/*",
  async (c) => c.html(await new Fw(c).require("./modules/defaultLayout.js")),
);

Deno.serve({ port: 8001 }, app.fetch);
