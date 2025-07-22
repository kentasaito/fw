export default async (fw, params) => `
  Hello ${params.name}
  ${await fw.require("./indexPage.js")}
`;
