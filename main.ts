import { Hono } from "@hono/hono";
import { serveStatic } from "@hono/hono/deno";
import { Fw } from "./Fw.js";

const app = new Hono();

app.get("/favicon.ico", (c) => c.body(null, 204));
app.get("/static/*", serveStatic({ root: "./" }));
app.get("/modules/*", serveStatic({ root: "./" }));
app.get("/client/scripts/*", serveStatic({ root: "./" }));
app.get(
  "/*",
  async (c) => c.html(await new Fw(c).require("./ui/layouts/defaultLayout.js")),
);

Deno.serve(app.fetch);
