export default async function () {
  return `
    <link rel="stylesheet" href="/modules/ui/topSheet/topSheet.css">
    <link rel="stylesheet" href="/modules/ui/topSheet/demo.css">
    <main>
      <button id="showTopSheet">Show top sheet</button>
      <button onclick="history.back()">&larr; Back</button>
    </main>
    ${await this.require(`./modules/ui/topSheet/topSheetComponent.js`)}
    <script type="module" src="/modules/ui/topSheet/demo.js"></script>
  `;
}
