export default async function () {
console.log(this.c.req.path.replace(/\/$/, "/index"));
  return `<!DOCTYPE html>
<html>
  <head>
    <meta name="viewport" content="width=360, user-scalable=no">
    <link rel="icon" href="data:" />
    <link rel="stylesheet" href="/static/reset.css" />
    <link rel="stylesheet" href="/static/default.css" />
  </head>
  <body style="opacity: 0;">
    ${await this.require(
    `./ui/pages${this.c.req.path.replace(/\/$/, "/index")}Page.js`,
  )}
    <script type="module">
      globalThis.addEventListener("pageshow", () => {
        document.body.style.transition = "opacity 0.3s ease";
        document.body.style.opacity = 1;
      });
    </script>
  </body>
</html>
`;
}
