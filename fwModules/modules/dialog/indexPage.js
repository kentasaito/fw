export default async function () {
  return `
    <link rel="stylesheet" href="/modules/dialog/dialog.css">
    <link rel="stylesheet" href="/modules/dialog/demo.css">
    <main>
      <button id="showDialog">Show dialog</button>
      <button onclick="history.back()">&larr; Back</button>
    </main>
    ${await this.require(`./modules/dialog/dialogComponent.js`)}
    <script type="module" src="/modules/dialog/demo.js"></script>
  `;
}
