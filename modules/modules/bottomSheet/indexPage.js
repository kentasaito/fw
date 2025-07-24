export default async function () {
  return `
    <link rel="stylesheet" href="/modules/bottomSheet/bottomSheet.css">
    <link rel="stylesheet" href="/modules/bottomSheet/demo.css">
    <main>
      <button id="showBottomSheet">Show bottom sheet</button>
      <button onclick="history.back()">&larr; Back</button>
    </main>
    ${await this.require(`./modules/bottomSheet/bottomSheetComponent.js`)}
    <script type="module" src="/modules/bottomSheet/demo.js"></script>
  `;
}
