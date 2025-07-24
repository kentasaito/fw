export default function () {
  return `
<style>
main {
  height: 100dvh;   
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  justify-content: center;
  align-items: center;
  text-align: center;
}
</style>
    <main>
      <h1>Module Demos</h1>
      <a href="/drawer/">Drawer</a>
      <a href="/topSheet/">Top Sheet</a>
      <a href="/bottomSheet/">Bottom Sheet</a>
      <hr>
      <a href="/carousel/">Carousel</a>
      <hr>
      <a href="/showcase/">Showcase</a>
    </main>
  `;
}
