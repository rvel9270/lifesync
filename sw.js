let activeReminders = [];

// האזנה לעדכוני רשימה מהאפליקציה המרכזית
self.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'UPDATE_REMINDERS') {
        activeReminders = event.data.reminders;
    }
});

// לוגיקת בדיקה מחזורית ברקע
setInterval(() => {
    const now = new Date();
    
    activeReminders.forEach(r => {
        const triggerTime = new Date(r.triggerDatetime);
        
        // בדיקה האם הזמן הנוכחי תואם לדקת ההתראה המבוקשת
        if (now.getFullYear() === triggerTime.getFullYear() &&
            now.getMonth() === triggerTime.getMonth() &&
            now.getDate() === triggerTime.getDate() &&
            now.getHours() === triggerTime.getHours() &&
            now.getMinutes() === triggerTime.getMinutes()) {
                
                // פקודת הקפצת התראת מערכת על מסך הנעילה
                self.registration.showNotification('LifeSync Pro - תזכורת חכמה', {
                    body: `הגיע הזמן לטפל ב: "${r.title}". קטגוריה: ${r.category}.`,
                    icon: 'https://cdn-icons-png.flaticon.com/512/552/552402.png',
                    vibrate: [200, 100, 200],
                    badge: 'https://cdn-icons-png.flaticon.com/512/552/552402.png'
                });
        }
    });
}, 60000); // ריצה אוטומטית בכל 60 שניות
