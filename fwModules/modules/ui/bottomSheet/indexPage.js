export default async function () {
  return `
    <link rel="stylesheet" href="/modules/ui/bottomSheet/bottomSheet.css">
    <link rel="stylesheet" href="/modules/ui/bottomSheet/demo.css">
    <main>
      <button id="showBottomSheet">Show bottom sheet</button>
      <button onclick="history.back()">&larr; Back</button>
    </main>
    ${await this.require(`./modules/ui/bottomSheet/bottomSheetComponent.js`)}
    <script type="module" src="/modules/ui/bottomSheet/demo.js"></script>
  `;
}
