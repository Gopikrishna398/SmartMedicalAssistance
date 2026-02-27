const NOTIFICATION_INTERVAL = 60000; // Check every minute

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

// Handle messages from the main app
self.addEventListener('message', (event) => {
  if (event.data.type === 'SCHEDULE_NOTIFICATION') {
    // Start checking this medicine's schedule
    checkMedicineSchedule(event.data.medicine);
  } else if (event.data.type === 'CANCEL_NOTIFICATION') {
    // Cancel notifications for this medicine
    cancelMedicineSchedule(event.data.medicineId);
  }
});

function checkMedicineSchedule(medicine) {
  setInterval(() => {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();

    medicine.schedule.forEach(schedule => {
      const [scheduleHour, scheduleMinute] = schedule.time.split(':').map(Number);
      
      if (currentHour === scheduleHour && currentMinute === scheduleMinute) {
        showNotification(medicine, schedule);
      }
    });
  }, NOTIFICATION_INTERVAL);
}

function showNotification(medicine, schedule) {
  const options = {
    body: `Time to take ${medicine.name} (${schedule.period})`,
    icon: '/medicine-icon.png', // Add an icon to your public folder
    badge: '/medicine-badge.png', // Add a badge icon to your public folder
    vibrate: [200, 100, 200],
    tag: `medicine-${medicine.id}-${schedule.time}`,
    renotify: true,
    actions: [
      { action: 'take', title: 'Take Now' },
      { action: 'snooze', title: 'Remind in 5 min' }
    ]
  };

  self.registration.showNotification(`Medicine Reminder`, options);
}

// Handle notification actions
self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  if (event.action === 'take') {
    // Mark medicine as taken
    // You could send this to your app to update the database
  } else if (event.action === 'snooze') {
    // Snooze the notification
    setTimeout(() => {
      showNotification(event.notification.data.medicine, event.notification.data.schedule);
    }, 5 * 60 * 1000); // 5 minutes
  }
}); 