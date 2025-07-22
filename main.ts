import { Hono } from "@hono/hono";
import { serveStatic } from "@hono/hono/deno";
import { Fw } from "./Fw.js";

const app = new Hono();

app.get(
  "/*",
  async (c) => c.html(await new Fw(c).require("./ui/layouts/defaultLayout.js")),
);
app.get("/static/*", serveStatic({ root: "./" }));

Deno.serve(app.fetch);
