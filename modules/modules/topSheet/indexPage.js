export default async function () {
  return `
    <link rel="stylesheet" href="/modules/topSheet/topSheet.css">
    <link rel="stylesheet" href="/modules/topSheet/demo.css">
    <main>
      <button id="showTopSheet">Show top sheet</button>
      <button onclick="history.back()">&larr; Back</button>
    </main>
    ${await this.require(`./modules/topSheet/topSheetComponent.js`)}
    <script type="module" src="/modules/topSheet/demo.js"></script>
  `;
}
