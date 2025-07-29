self.addEventListener('notificationclick', event => {
  event.notification.close();
  // クリック時の挙動入れてOK
});
