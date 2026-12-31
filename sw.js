self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});
self.addEventListener('push', event => {
  let data = {};

  try {
    data = event.data ? event.data.json() : {};
  } catch {
    data = {};
  }

  const title =
    typeof data?.title === 'string'
      ? data.title
      : 'REDVOW Test Notification';

  const body =
    typeof data?.body === 'string'
      ? data.body
      : 'A REDVOW test notification arrived.';

  event.waitUntil(
    self.registration.showNotification(title, {
      body: body,
      tag: 'redvow-' + crypto.randomUUID()
    })
  );
});

self.addEventListener('notificationclick', event => {
  event.notification.close();

  event.waitUntil(
    self.clients.openWindow(self.registration.scope)
  );
});
