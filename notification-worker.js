self.addEventListener('install', (event) => {
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(clients.claim());
});

self.addEventListener('notificationclick', (event) => {
    event.notification.close();

    if (event.action === 'take') {
        // Handle "Take Now" action
        event.waitUntil(
            clients.matchAll({ type: 'window' }).then((clientList) => {
                if (clientList.length > 0) {
                    clientList[0].navigate('/dashboard');
                    clientList[0].focus();
                }
            })
        );
    } else if (event.action === 'snooze') {
        // Snooze for 10 minutes
        setTimeout(() => {
            self.registration.showNotification(event.notification.title, {
                body: event.notification.body,
                tag: event.notification.tag
            });
        }, 10 * 60 * 1000);
    }
});