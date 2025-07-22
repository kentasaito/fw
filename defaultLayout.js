export default async function (params) {
  return `
    Hello ${params.name}
    ${await this.require("./indexPage.js")}
  `;
}
