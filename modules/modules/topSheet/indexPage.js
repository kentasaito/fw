export default function () {
  return `
    <link rel="stylesheet" href="/modules/topSheet/topSheet.css">
    <link rel="stylesheet" href="/modules/topSheet/demo.css">
    <main>
      <button id="showTopSheet">Show top sheet</button>
      <button onclick="history.back()">&larr; Back</button>
    </main>
    <div id="topSheet" class="topSheet">
      <h1>Top Sheet</h1>
      <div>
        <div>
          <button id="hideTopSheet">Hide top sheet</button>
        </div>
        <p>You can also hide the top sheet by swiping up on the top sheet, tapping the overlay, or pressing the Escape key.</p>
      </div>
    </div>
    <script type="module" src="/modules/topSheet/demo.js"></script>
  `;
}
