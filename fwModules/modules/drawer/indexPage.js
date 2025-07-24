export default async function () {
  return `
    <link rel="stylesheet" href="/modules/drawer/drawer.css">
    <link rel="stylesheet" href="/modules/drawer/demo.css">
    <main>
      <button id="showDrawer">Show drawer</button>
      <p>You can also show the drawer by swiping right on the body.</p>
      <button onclick="history.back()">&larr; Back</button>
    </main>
    ${await this.require(`./modules/drawer/drawerComponent.js`)}
    <script type="module" src="/modules/drawer/demo.js"></script>
  `;
}
