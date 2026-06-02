// 1. קוד להחלת מצב כהה אוטומטי כבר בטעינה (אם המשתמש מחובר ושמר הגדרה כזו)
const user = JSON.parse(sessionStorage.getItem('currentUser'));
if (user && user.settings && user.settings.darkMode) {
    document.body.classList.add('dark-mode');
}

// 2. נתונים התחלתיים במידה והמערכת ריקה לגמרי
const initialUsers = [
    { username: "admin", password: "123", settings: { darkMode: false, delay: 2000 } },
    { username: "user1", password: "456", settings: { darkMode: true, delay: 3000 } }
];

// 3. פונקציה לאתחול ה-Local Storage במידה והוא ריק
function initApp() {
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify(initialUsers));
    }
}

// 4. ניהול תהליך הכניסה וההרשמה
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const userVal = document.getElementById('username').value;
    const passVal = document.getElementById('password').value;
    const msg = document.getElementById('message');

    // שליפת הנתונים העדכניים מה-LocalStorage
    let users = JSON.parse(localStorage.getItem('users')) || [];
    
    // חיפוש המשתמש לפי שם בלבד קודם כל
    const existingUser = users.find(u => u.username === userVal);

    if (existingUser) {
        // --- מצב א': משתמש קיים, בודקים סיסמה ---
        if (existingUser.password === passVal) {
            sessionStorage.setItem('currentUser', JSON.stringify(existingUser));
            msg.style.color = "green";
            msg.innerText = "התחברת בהצלחה! מעביר לרשימת המתכונים...";
            
            setTimeout(() => {
                window.location.href = "recipes.html"; 
            }, 1000);
        } else {
            msg.style.color = "red";
            msg.innerText = "סיסמה שגויה, נסי שוב.";
        }
    } else {
        // --- מצב ב': משתמש לא קיים - יוצרים משתמש חדש עם הגדרות ברירת מחדל ---
        const newUser = {
            username: userVal,
            password: passVal,
            settings: { 
                darkMode: false, 
                delay: 2000 
            }
        };

        // שמירה במאגר המשתמשים
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        
        // שמירה כמשתמש מחובר כרגע
        sessionStorage.setItem('currentUser', JSON.stringify(newUser));

        msg.style.color = "blue";
        msg.innerText = "ברוכה הבאה! נוצר משתמש חדש, מעביר למתכונים...";

        setTimeout(() => {
            window.location.href = "recipes.html"; 
        }, 1500);
    }
});

// הפעלת האתחול
initApp();