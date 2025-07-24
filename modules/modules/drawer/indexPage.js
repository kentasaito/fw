export default function () {
  return `
    <link rel="stylesheet" href="/modules/drawer/drawer.css">
    <link rel="stylesheet" href="/modules/drawer/demo.css">
    <button id="showDrawer">Show drawer</button>
    <button id="hideDrawer">Hide drawer</button>
    <div id="drawer" class="drawer" style="visibility: hidden;">
      Drawer
    </div>
    <script type="module" src="/modules/drawer/demo.js"></script>
  `;
}
