import { Context } from "@hono/hono";

export class Fw {
  c;

  constructor(c: Context) {
    this.c = c;
  }

  async require(path: string, params: object) {
    return (await import(path)).default.bind(this)(params);
  }
}
