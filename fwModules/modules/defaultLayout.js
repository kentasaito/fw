export default async function () {
  return `<!DOCTYPE html>
<html>
  <head>
    <meta name="viewport" content="width=360, user-scalable=no">
    <link rel="stylesheet" href="/modules/reset.css" />
    <link rel="stylesheet" href="/modules/demo.css" />
  </head>
  <body style="opacity: 0;">
    ${await this.require(
    `./modules${this.c.req.path.replace(/\/$/, "/index")}Page.js`,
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
