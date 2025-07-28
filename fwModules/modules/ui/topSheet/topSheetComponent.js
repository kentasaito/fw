export default function () {
  return `
    <div id="topSheet" class="topSheet">
      <h1>Top Sheet</h1>
      <hr>
      <div>
        <div>
          <button id="showBottomSheet">Show bottom sheet</button>
        </div>
        <hr>
        <div>
          <button id="hideTopSheet">Hide top sheet</button>
        </div>
        <p>You can also hide the top sheet by swiping up on the top sheet, tapping the backdrop, or pressing the Escape key.</p>
      </div>
    </div>
  `;
}
