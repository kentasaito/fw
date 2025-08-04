export default async function () {
  return `
<button onclick="onClick();">Click!</button>
<script>
  async function onClick() {
    if (!('serviceWorker' in navigator)) {
      alert('Service Worker対応してへんで！');
      return;
    }
    const reg = await navigator.serviceWorker.register('/static/sw.js');
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') {
      alert('通知の許可もろてへんで！');
      return;
    }
    reg.showNotification("やっほ〜🎉 通知テストやで！");
  }
</script>
  `;
}
