export default async function () {
  return `
    <link rel="stylesheet" href="/modules/ui/dialog/dialog.css">
    <link rel="stylesheet" href="/modules/ui/dialog/demo.css">
    <main>
      <button id="showDialog">Show dialog</button>
      <button onclick="history.back()">&larr; Back</button>
    </main>
    ${await this.require(`./modules/ui/dialog/dialogComponent.js`)}
    <script type="module" src="/modules/ui/dialog/demo.js"></script>
  `;
}
