# 🛸 Cosmic Encounter – Alien Selector

אפליקציית בחירת גזעי חיזרים למשחק Cosmic Encounter.

## הקמה ופריסה

### שלב 1: הורד את הפרויקט

```bash
git clone <your-repo-url>
cd cosmic-encounter
npm install
```

### שלב 2: הגדר Firebase

1. גש ל-[Firebase Console](https://console.firebase.google.com)
2. צור פרויקט חדש (New project)
3. לחץ על **Firestore Database** → Create database (production mode)
4. עבור לפרויקט שלך: **Project Settings** → **Your apps** → Add app (Web, `</>`)
5. העתק את הקונפיגורציה

6. צור קובץ `.env.local` בתיקיית הפרויקט:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIza...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123
```

7. ב-Firebase Console → Firestore → **Rules**, הגדר:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /games/{gameId} {
      allow read, write: if true;
    }
  }
}
```

> **הערה:** לסביבת production מומלץ להגביל את הגישה, אך לצרכי המשחק הביתי ללא אימות – `allow read, write: if true` מספיק.

### שלב 3: הרץ מקומית

```bash
npm run dev
```

פתח http://localhost:3000

### שלב 4: פרוס ל-Vercel

1. דחוף לגיטהאב:
```bash
git init
git add .
git commit -m "Initial commit – Cosmic Encounter Alien Selector"
git remote add origin https://github.com/<your-username>/cosmic-encounter.git
git push -u origin main
```

2. גש ל-[vercel.com](https://vercel.com) → New Project → Import Git Repository

3. ב-Vercel, עבור ל-**Settings → Environment Variables** והוסף את כל משתני ה-`NEXT_PUBLIC_FIREBASE_*`

4. לחץ **Deploy** 🚀

---

## איך משתמשים

1. **מנהל המשחק** נכנס לאפליקציה → **משחק חדש**
2. מגדיר שמות שחקנים, קוד אישי לכל אחד, הרחבות ורמת קושי
3. שומר את **קוד המשחק** (6 תווים) ושולח לשחקנים
4. כל **שחקן** פותח את האפליקציה → מכניס קוד משחק → לוחץ על שמו → מקליד קוד אישי → בוחר גזע מבין 3 אפשרויות
5. לאחר שכולם בחרו, **מנהל המשחק** לוחץ על "כניסת מנהל" → מכניס קוד מנהל → **חשיפה!**


---

## הוספת תמונות לגזעים

האפליקציה תציג placeholder גרפי מעוצב אם אין תמונה. להוסיף תמונות אמיתיות:

1. סרקו/צלמו את קלפי הגזעים שלכם
2. שמרו כל תמונה בתיקיית `public/aliens/` עם שם הקובץ `{alien-id}.jpg`
   - לדוגמה: `public/aliens/virus.jpg`, `public/aliens/zombie.jpg`
3. פרוסו מחדש – Vercel יעלה את התמונות אוטומטית

ראו את הקובץ `public/aliens/HOW_TO_ADD_IMAGES.txt` לרשימה מלאה של ה-IDים.

---

## מבנה הפרויקט

```
app/
  page.tsx               ← דף הבית
  game/
    new/page.tsx         ← יצירת משחק חדש
    [gameId]/
      page.tsx           ← לובי המשחק
      select/page.tsx    ← בחירת גזע
      reveal/page.tsx    ← חשיפת הגזעים
lib/
  aliens.ts              ← נתוני 170 גזעים (7 הרחבות)
  types.ts               ← TypeScript types
  firebase.ts            ← Firebase config
  gameService.ts         ← לוגיקת המשחק
  session.ts             ← session storage
components/
  AlienPortrait.tsx      ← תמונת גזע + placeholder SVG
public/aliens/           ← תמונות הגזעים (לא חובה)
```
