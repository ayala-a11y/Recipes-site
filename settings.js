// 1. הגדרת המשתמש - נשתמש ב-let כדי שנוכל לעדכן אותו
let currentUser = null;

// פונקציה לבדיקת חיבור וטעינה
function checkUserAndInit() {
    const sessionData = sessionStorage.getItem('currentUser');
    
    if (!sessionData) {
        console.error("אין משתמש ב-sessionStorage");
        // במקום Alert מעצבן כל פעם, פשוט נעביר ללוגין אם אין ברירה
        // alert("אנא התחברי למערכת");
        // window.location.href = "index.html"; 
        return;
    }

    currentUser = JSON.parse(sessionData);
    
    // מילוי השדות
    if (currentUser && currentUser.settings) {
        document.getElementById('delay-input').value = currentUser.settings.delay / 1000;
        document.getElementById('theme-select').value = currentUser.settings.darkMode ? 'dark' : 'light';
        applyTheme(currentUser.settings.darkMode);
    }
}

function applyTheme(isDark) {
    if (isDark) {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }
}

function saveSettings() {
    if (!currentUser) {
        alert("שגיאה: משתמש לא מזוהה");
        return;
    }

    const delay = document.getElementById('delay-input').value * 1000;
    const isDark = document.getElementById('theme-select').value === 'dark';

    // עדכון המשתמש
    currentUser.settings.delay = delay;
    currentUser.settings.darkMode = isDark;

    // עדכון ב-LocalStorage
    const allUsers = JSON.parse(localStorage.getItem('users')) || [];
    const userIndex = allUsers.findIndex(u => u.username === currentUser.username);
    
    if (userIndex !== -1) {
        allUsers[userIndex] = currentUser;
        localStorage.setItem('users', JSON.stringify(allUsers));
        
        // עדכון ה-Session
        sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        alert("נשמר! עובר למתכונים...");
        window.location.href = "recipes.html";
    }
}

// הפעלה
checkUserAndInit();

// הוספת האירוע לשינוי צבע
document.getElementById('theme-select').addEventListener('change', function() {
    applyTheme(this.value === 'dark');
});