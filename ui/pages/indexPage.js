export default async function () {
  return `
    <link rel="stylesheet" href="/modules/drawer/drawer.css">
    <link rel="stylesheet" href="/static/modules/drawer.css">
    <link rel="stylesheet" href="/modules/topSheet/topSheet.css">
    <link rel="stylesheet" href="/static/modules/topSheet.css">
    <link rel="stylesheet" href="/modules/bottomSheet/bottomSheet.css">
    <link rel="stylesheet" href="/static/modules/bottomSheet.css">
    <link rel="stylesheet" href="/modules/dialog/dialog.css">
    <link rel="stylesheet" href="/static/modules/dialog.css">
    <main>
      <button id="showDrawer">Show drawer</button>
      <p>You can also show the drawer by swiping right on the body.</p>
      <button onclick="history.back()">&larr; Back</button>
    </main>
    ${await this.require(`./ui/components/modules/drawerComponent.js`)}
    ${await this.require(`./ui/components/modules/topSheetComponent.js`)}
    ${await this.require(`./ui/components/modules/bottomSheetComponent.js`)}
    ${await this.require(`./ui/components/modules/dialogComponent.js`)}
    <script type="module" src="/client/scripts/indexScript.js"></script>
  `;
}
