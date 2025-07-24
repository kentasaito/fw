export default async function () {
  return `
    <link rel="stylesheet" href="/modules/drawer/drawer.css">
    <link rel="stylesheet" href="/modules/drawer/demo.css">
    <link rel="stylesheet" href="/modules/topSheet/topSheet.css">
    <link rel="stylesheet" href="/modules/topSheet/demo.css">
    <link rel="stylesheet" href="/modules/bottomSheet/bottomSheet.css">
    <link rel="stylesheet" href="/modules/bottomSheet/demo.css">
    <link rel="stylesheet" href="/modules/dialog/dialog.css">
    <link rel="stylesheet" href="/modules/dialog/demo.css">
    <main>
      <button id="showDrawer">Show drawer</button>
      <p>You can also show the drawer by swiping right on the body.</p>
      <button onclick="history.back()">&larr; Back</button>
    </main>
    ${await this.require(`./modules/drawer/drawerComponent.js`)}
    ${await this.require(`./modules/topSheet/topSheetComponent.js`)}
    ${await this.require(`./modules/bottomSheet/bottomSheetComponent.js`)}
    ${await this.require(`./modules/dialog/dialogComponent.js`)}
    <script type="module" src="/modules/showcase/demo.js"></script>
  `;
}
