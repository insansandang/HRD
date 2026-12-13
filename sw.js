self.addEventListener('push', e => {
  const d = e.data ? e.data.json() : {};
  e.waitUntil(self.registration.showNotification(d.judul || 'HRIS PRO', { body: d.isi || '', icon: 'icon-192.png', data: './' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(w => {
    const ada = w.find(c => c.url.startsWith(self.registration.scope));
    return ada ? ada.focus() : clients.openWindow(self.registration.scope);
  }));
});
