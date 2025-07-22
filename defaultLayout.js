export default async function (params) {
  return `<!DOCTYPE html>
<html>
  <body>
    <h1>Hello ${params.name}</h1>
    ${await this.require("./indexPage.js")}
  </body>
</html>
`;
}
