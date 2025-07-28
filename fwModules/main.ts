import { Hono } from "@hono/hono";
import { serveStatic } from "@hono/hono/deno";
import { Fw } from "./Fw.js";
import { WebSocketServer } from "./modules/logic/webSocket/WebSocketServer.ts";

const app = new Hono();

app.get('/ws', WebSocketServer.route());


app.get("/favicon.ico", (c) => c.body(null, 204));
app.get("/static/*", serveStatic({ root: "./" }));
app.get("/modules/*", serveStatic({ root: "./" }));
app.get(
  "/*",
  async (c) => c.html(await new Fw(c).require("./modules/defaultLayout.js")),
);

Deno.serve({ port: 8001 }, app.fetch);
