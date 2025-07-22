export default async function () {
  return `<!DOCTYPE html>
<html>
  <head>
    <link rel="icon" href="data:image/x-icon;base64,AAABAAEAEBAAAAEAIABoBAAAFgAAACgAAAAQAAAAIAAAAAEAGAAAAAAAAAAAAAAAAAAAAAAAAAAA" />
    <link rel="stylesheet" href="/static/reset.css" />
  </head>
  <body>
    ${await this.require(
    `./ui/pages${this.c.req.path.replace(/\/$/, "/index")}Page.js`,
  )}
  </body>
</html>
`;
}
