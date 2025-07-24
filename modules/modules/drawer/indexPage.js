export default function () {
  return `
    <link rel="stylesheet" href="/modules/drawer/drawer.css">
    <link rel="stylesheet" href="/modules/drawer/demo.css">
    <main>
      <button id="showDrawer">Show drawer</button>
      <p>You can also show the drawer by swiping right on the body.</p>
      <button onclick="history.back()">&larr; Back</button>
    </main>
    <div id="drawer" class="drawer">
      <h1>Drawer</h1>
      <div>
        <div>
          <button id="hideDrawer">Hide drawer</button>
        </div>
        <p>You can also hide the drawer by swiping left on the drawer, tapping the overlay, or pressing the Escape key.</p>
      </div>
    </div>
    <script type="module" src="/modules/drawer/demo.js"></script>
  `;
}
