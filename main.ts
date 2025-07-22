import { Hono } from "@hono/hono";
import { serveStatic } from "@hono/hono/deno";

class Fw {
  async require(path: string, params: object) {
    return (await import(path)).default(this, params);
  }
}

const app = new Hono();

app.get("/", async (c) => {
  const fw = new Fw(c);
  return c.html(await fw.require("./defaultLayout.js", { name: "world" }));
});
app.get("/static/*", serveStatic({ root: "./" }));

Deno.serve(app.fetch);
