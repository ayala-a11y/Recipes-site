document.addEventListener('DOMContentLoaded', () => {
    // שליפת הנתונים
    const recipeId = sessionStorage.getItem('selectedRecipeId');
    const recipes = JSON.parse(localStorage.getItem('recipes')) || [];
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));

    // מציאת המתכון הנכון
    const recipe = recipes.find(r => r.id == recipeId);

    if (recipe) {
        document.getElementById('recipe-title').innerText = recipe.name;
        document.getElementById('recipe-ingredients').innerText = recipe.ingredients;
        document.getElementById('recipe-instructions').innerText = recipe.instructions;
    } else {
        document.getElementById('recipe-title').innerText = "אופס! מתכון לא נמצא";
    }

    // החלת מצב כהה
    if (currentUser?.settings?.darkMode) {
        document.body.classList.add('dark-mode');
    }
});

let isReading = false;

async function startReading() {
    if (isReading) return;
    
    const ingredients = document.getElementById('recipe-ingredients').innerText;
    const instructions = document.getElementById('recipe-instructions').innerText;
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    const delay = currentUser?.settings?.delay || 2000;

    // בניית רשימת הקראה: כותרת מצרכים -> המצרכים -> כותרת הוראות -> ההוראות
    const linesToRead = [
        "המצרכים הדרושים הם:",
        ...ingredients.split('\n'),
        "אופן ההכנה הוא:",
        ...instructions.split('\n')
    ].filter(line => line.trim() !== "");

    isReading = true;

    for (let line of linesToRead) {
        if (!isReading) break;

        const utterance = new SpeechSynthesisUtterance(line);
        utterance.lang = 'he-IL';
        utterance.rate = 0.9;
        
        window.speechSynthesis.speak(utterance);

        // מחכים שהקריין יסיים + זמן ההמתנה מההגדרות
        await new Promise((resolve) => {
            utterance.onend = () => setTimeout(resolve, delay);
        });
    }
    isReading = false;
}

function stopReading() {
    isReading = false;
    window.speechSynthesis.cancel();
}

function goBack() {
    window.location.href = "recipes.html";
}