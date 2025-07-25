export default function () {
  return `
    <div id="carousel" class="carousel">
      <div class="items">
        <div class="templates">
          <div
            class="item"
            style="display: flex; flex-direction: column; align-items: center; padding: 2rem"
          >
            <img
              class="image"
              style="border-radius: 50%; width: 128px; height: 128px"
            >
            <h1 class="name" style="font-size: 1.5rem"></h1>
            <p class="quote" style="text-align: center"></p>
            <div class="buttons" style="margin-top: auto">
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
