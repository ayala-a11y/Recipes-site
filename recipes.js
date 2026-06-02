// 1. הגדרות ונתונים ראשוניים
const user = JSON.parse(sessionStorage.getItem('currentUser'));
if (user && user.settings && user.settings.darkMode) {
    document.body.classList.add('dark-mode');
}

const initialRecipes = [
    { 
        id: 1, 
        name: "פנקייק אוורירי", 
        ingredients: "כוס קמח\nכוס חלב\nביצה אחת\n2 כפות סוכר\nכפית תמצית וניל", 
        instructions: "בקערה גדולה טורפים את הביצה עם הסוכר.\nמוסיפים את החלב ותמצית הוניל ומערבבים.\nמוסיפים את הקמח בהדרגה עד לקבלת תערובת חלקה.\nמחממים מחבת עם מעט חמאה או שמן.\nיוצקים מהתערובת ומטגנים עד להופעת בועות.\nהופכים לצד השני לדקה נוספת ומגישים." 
    },
    { 
        id: 2, 
        name: "סלט יווני קלאסי", 
        ingredients: "2 עגבניות\n2 מלפפונים\nבצל סגול קטן\nחצי כוס זיתי קלמטה\n100 גרם גבינת פטה\nשמן זית ולימון", 
        instructions: "חותכים את העגבניות והמלפפונים לקוביות גסות.\nפורסים את הבצל הסגול לטבעות דקות.\nמניחים את הירקות בקערה ומוסיפים את הזיתים.\nמתבלים בשמן זית, מיץ לימון ומלח.\nמניחים את גבינת הפטה מעל ומפזרים מעט אורגנו." 
    },
    { 
        id: 3, 
        name: "פסטה ברוטב עגבניות", 
        ingredients: "חבילת פסטה\n5 עגבניות בשלות\n3 שיני שום\nכף רסק עגבניות\nחופן עלי בזיליקום", 
        instructions: "מבשלים את הפסטה במים רותחים עם מלח לפי הוראות היצרן.\nבמחבת נפרדת מטגנים שום קצוץ בשמן זית.\nמגרדים את העגבניות ומוסיפים למחבת.\nמוסיפים רסק עגבניות, מלח ומעט סוכר.\nמבשלים על אש קטנה כ-10 דקות.\nמערבבים את הפסטה עם הרוטב ומוסיפים בזיליקום טרי." 
    },
    { 
        id: 4, 
        name: "שקשוקה ביתית", 
        ingredients: "4 ביצים\n5 עגבניות קצוצות\nפלפל אדום אחד\n2 שיני שום\nכף פפריקה מתוקה", 
        instructions: "מטגנים את הפלפל והשום במחבת גדולה.\nמוסיפים את העגבניות והתבלינים ומבשלים עד לריכוך.\nיוצרים גומחות בתוך הרוטב ושוברים לתוכן את הביצים.\nמכסים את המחבת ומבשלים על אש קטנה.\nמורידים מהאש כשהחלבון מוכן והחלמון עדיין רך." 
    },
    { 
        id: 5, 
        name: "עוגיות שוקולד צ'יפס", 
        ingredients: "200 גרם חמאה רכה\nכוס סוכר חום\nחצי כוס סוכר לבן\n2 כוסות קמח\nכוס נטיפי שוקולד צ'יפס", 
        instructions: "מחממים תנור ל-180 מעלות.\nמערבבים את החמאה עם שני סוגי הסוכר.\nמוסיפים ביצה ותמצית וניל ומערבבים היטב.\nמוסיפים קמח ושוקולד צ'יפס ומערבבים רק עד לאיחוד.\nיוצרים כדורים קטנים ומניחים על תבנית עם נייר אפייה.\nאופים כ-10 דקות עד שהקצוות מזהיבים." 
    },
    { 
        id: 6, 
        name: "אורז לבן אחד אחד", 
        ingredients: "2 כוסות אורז פרסי\n4 כוסות מים רותחים\n3 כפות שמן\nכפית מלח", 
        instructions: "שוטפים את האורז היטב ומסננים.\nמחממים שמן בסיר ומטגנים את האורז כ-2 דקות.\nמוסיפים מלח ומים רותחים ומערבבים פעם אחת.\nמכסים את הסיר ומנמיכים את האש למינימום.\nמבשלים בדיוק 20 דקות.\nמכבים את האש ומשאירים מכוסה עוד 5 דקות." 
    },
    { 
        id: 7, 
        name: "חביתת ירק מושקעת", 
        ingredients: "2 ביצים\nחצי כוס פטרוזיליה קצוצה\nחצי בצל קטן קצוץ\nמלח ופלפל", 
        instructions: "טורפים את הביצים בקערה קטנה.\nמוסיפים את הירק הקצוץ והבצל ומתבלים.\nמחממים מעט שמן במחבת קטנה.\nיוצקים את התערובת ומטגנים עד להזהבה.\nהופכים בזהירות לצד השני לדקה נוספת." 
    },
    { 
        id: 8, 
        name: "תפוחי אדמה בתנור", 
        ingredients: "4 תפוחי אדמה גדולים\nרבע כוס שמן זית\nכף פפריקה\nכפית מלח גס\n3 ענפי רוזמרין", 
        instructions: "חותכים את תפוחי האדמה לפלחים (סירות).\nמניחים בקערה ומערבבים עם שמן הזית והתבלינים.\nמסדרים על תבנית אפייה בשכבה אחת.\nמפזרים את הרוזמרין מעל.\nאופים ב-200 מעלות כ-40 דקות עד להשחמה." 
    },
    { 
        id: 9, 
        name: "שייק פירות מרענן", 
        ingredients: "בננה אחת\nכוס תותים קפואים\nכוס חלב או מיץ תפוזים\nכפית דבש", 
        instructions: "מכניסים את כל המרכיבים לבלנדר.\nטוחנים במהירות גבוהה עד לקבלת מרקם חלק.\nטועמים ומוסיפים דבש אם צריך.\nמוזגים לכוס גבוהה ושותים מיד." 
    },
    { 
        id: 10, 
        name: "מרק עדשים כתומות", 
        ingredients: "2 כוסות עדשים כתומות\nבצל אחד\n2 גזרים\nכפית כמון\nמלח ופלפל", 
        instructions: "מטגנים בצל וגזר קצוצים בסיר גדול.\nשוטפים את העדשים ומוסיפים לסיר.\nממלאים במים עד גובה של 5 סנטימטר מעל העדשים.\nמביאים לרתיחה ומבשלים על אש קטנה כ-30 דקות.\nמתבלים בכמון, מלח ופלפל.\nטוחנים בבלנדר מוט לקבלת מרקם קטיפתי." 
    }
];

// 2. פונקציות ליבה
function initRecipes() {
    if (!localStorage.getItem('recipes')) {
        localStorage.setItem('recipes', JSON.stringify(initialRecipes));
    }
    displayRecipes();
}

function displayRecipes(filter = "") {
    const listElement = document.getElementById('recipes-list');
    const recipes = JSON.parse(localStorage.getItem('recipes')) || [];
    listElement.innerHTML = ""; 

    const filtered = recipes.filter(r => r.name.toLowerCase().includes(filter.toLowerCase()));

    filtered.forEach(recipe => {
        const card = document.createElement('div');
        card.className = 'recipe-card';
        card.innerHTML = `
            <div style="font-size: 40px; margin-bottom: 10px;">🍲</div>
            <h4>${recipe.name}</h4>
            <button onclick="viewRecipe(${recipe.id})">📖 צפה במתכון</button>
        `;
        listElement.appendChild(card);
    });
}

function viewRecipe(id) {
    sessionStorage.setItem('selectedRecipeId', id);
    window.location.href = "recipe-view.html";
}

// 3. ניהול המודל (הוספת מתכון)
const modal = document.getElementById('recipe-modal');
const addBtn = document.getElementById('add-recipe-btn');

if (addBtn) {
    addBtn.onclick = function() {
        modal.style.display = "block";
    };
}

function closeModal() { 
    modal.style.display = "none";
    document.getElementById('recipe-name').value = "";
    document.getElementById('recipe-ingredients').value = "";
    document.getElementById('recipe-instructions').value = "";
}

function saveNewRecipe() {
    const name = document.getElementById('recipe-name').value;
    const ingredients = document.getElementById('recipe-ingredients').value;
    const instructions = document.getElementById('recipe-instructions').value;

    if (name && ingredients && instructions) {
        const recipes = JSON.parse(localStorage.getItem('recipes')) || [];
        const newRecipe = { id: Date.now(), name, ingredients, instructions };
        recipes.push(newRecipe);
        localStorage.setItem('recipes', JSON.stringify(recipes));
        displayRecipes();
        closeModal();
    } else {
        alert("נא למלא את כל השדות!");
    }
}

// 4. אירועים (Events)
document.getElementById('search-input').addEventListener('input', (e) => {
    displayRecipes(e.target.value);
});

function logout() {
    sessionStorage.removeItem('currentUser');
    alert("מתנתק מהמערכת...");
    window.location.href = "index.html";
}

// הפעלה
initRecipes();