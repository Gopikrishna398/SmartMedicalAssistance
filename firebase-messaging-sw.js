importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyBj3-Kj0EXxd7YFxYHBJFJ9viFvY1JBxKs",
  authDomain: "smart-medication-assistant.firebaseapp.com",
  projectId: "smart-medication-assistant",
  storageBucket: "smart-medication-assistant.appspot.com",
  messagingSenderId: "1098133588344",
  appId: "1:1098133588344:web:d2d9e2e7e2f3e2e2e2f3e2"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const { title, body } = payload.notification;
  const notificationOptions = {
    body,
    icon: '/medicine-icon.png',
    badge: '/medicine-badge.png',
    tag: 'medicine-reminder',
    renotify: true,
    actions: [
      { action: 'take', title: 'Take Now' },
      { action: 'snooze', title: 'Remind in 5 min' }
    ]
  };

  self.registration.showNotification(title, notificationOptions);
}); 