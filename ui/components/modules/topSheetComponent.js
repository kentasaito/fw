/*
export default function () {
  return `
    <div id="topSheet" class="topSheet">
      <h1>Top Sheet</h1>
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
*/
export default function () {
  return `
    <div id="carousel" class="topSheet carousel">
      <div class="items">
        <div class="templates">
          <div class="item">
            <img class="image">
            <h1 class="name"></h1>
            <p class="quote"></p>
            <hr>
            <div class="buttons">
              <button class="showBottomSheet">Show bottom sheet</button>
            </div>
          </div>
          <div class="no-items" style="text-align: center; padding: 1.5rem 3rem">
            <h1 style="margin: 0; font-size: 1.5rem">No items</h1>
          </div>
          <div
            class="missing-item"
            style="text-align: center; padding: 1.5rem 3rem"
          >
            <h1 style="margin: 0; font-size: 1.5rem">Missing item</h1>
          </div>
        </div>
        <div class="instances"></div>
      </div>
    </div>
  `;
}
