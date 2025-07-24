export class Fw {
  constructor(c) {
    this.c = c;
  }

  async require(path, params) {
    return (await import(path)).default.bind(this)(params);
  }
}
