export default async function () {
  return `
    <link rel="stylesheet" href="/modules/topSheet/topSheet.css">
    <link rel="stylesheet" href="/modules/carousel/carousel.css">
    <link rel="stylesheet" href="/modules/topSheet/demo.css">
    <link rel="stylesheet" href="/modules/carousel/demo.css">
    <main>
      ${await this.require(`./modules/topSheet/topSheetComponent.js`)}
      <button onclick="history.back()">&larr; Back</button>
    </main>
    <script type="module" src="/modules/carousel/demo.js"></script>
  `;
}
