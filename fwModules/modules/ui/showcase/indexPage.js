export default async function () {
  return `
    <link rel="stylesheet" href="/modules/ui/drawer/drawer.css">
    <link rel="stylesheet" href="/modules/ui/drawer/demo.css">
    <link rel="stylesheet" href="/modules/ui/topSheet/topSheet.css">
    <link rel="stylesheet" href="/modules/ui/topSheet/demo.css">
    <link rel="stylesheet" href="/modules/ui/bottomSheet/bottomSheet.css">
    <link rel="stylesheet" href="/modules/ui/bottomSheet/demo.css">
    <link rel="stylesheet" href="/modules/ui/dialog/dialog.css">
    <link rel="stylesheet" href="/modules/ui/dialog/demo.css">
    <link rel="stylesheet" href="/modules/ui/carousel/carousel.css">
    <link rel="stylesheet" href="/modules/ui/carousel/demo.css">
    <main>
      <button id="showDrawer">Show drawer</button>
      <p>You can also show the drawer by swiping right on the body.</p>
      <button onclick="history.back()">&larr; Back</button>
    </main>
    ${await this.require(`./modules/ui/drawer/drawerComponent.js`)}
    ${await this.require(`./modules/ui/carousel/carouselComponent.js`)}
    ${await this.require(`./modules/ui/bottomSheet/bottomSheetComponent.js`)}
    ${await this.require(`./modules/ui/dialog/dialogComponent.js`)}
    <script type="module" src="/modules/ui/showcase/demo.js"></script>
  `;
}
