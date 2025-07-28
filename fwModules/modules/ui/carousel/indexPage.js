export default async function () {
  return `
    <link rel="stylesheet" href="/modules/ui/carousel/carousel.css">
    <link rel="stylesheet" href="/modules/ui/carousel/demo.css">
    <main>
      ${await this.require(`./modules/ui/carousel/carouselComponent.js`)}
      <button id="historyBack" onclick="history.back()">&larr; Back</button>
    </main>
    <script type="module" src="/modules/ui/carousel/demo.js"></script>
  `;
}
