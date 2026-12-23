self.addEventListener('push', event => {
  event.waitUntil(
    self.registration.showNotification(
      'SOS test alert', {
        body: 'A remote test notification arrived.',
        tag: 'sos-remote-test'
      }
    )
  );
});

self.addEventListener('notificationclick', event => {
  event.notification.close();

  event.waitUntil(
    self.clients.openWindow(self.registration.scope)
  );
});