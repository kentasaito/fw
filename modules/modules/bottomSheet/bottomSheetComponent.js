export default function () {
  return `
    <div id="bottomSheet" class="bottomSheet">
      <h1>Bottom Sheet</h1>
      <div>
        <div>
          <button id="showDialog">Show dialog</button>
        </div>
        <hr>
        <div>
          <button id="hideBottomSheet">Hide bottom sheet</button>
        </div>
        <p>You can also hide the bottom sheet by swiping down on the bottom sheet, tapping the overlay, or pressing the Escape key.</p>
      </div>
    </div>
  `;
}
