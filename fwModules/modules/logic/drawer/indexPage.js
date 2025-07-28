export default async function () {
  return `
    <link rel="stylesheet" href="/modules/ui/drawer/drawer.css">
    <link rel="stylesheet" href="/modules/ui/drawer/demo.css">
    <main>
      <button id="showDrawer">Show drawer</button>
      <p>You can also show the drawer by swiping right on the body.</p>
      <button onclick="history.back()">&larr; Back</button>
    </main>
    ${await this.require(`./modules/ui/drawer/drawerComponent.js`)}
    <script type="module" src="/modules/ui/drawer/demo.js"></script>
  `;
}
