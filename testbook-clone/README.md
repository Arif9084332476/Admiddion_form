# TestClone (Testbook Home Replica)

A scalable Next.js + Firebase application replicating major flows from testbook.com/home:
- Home experience (hero, categories, test series, live classes)
- Exam category browsing
- Full mock test engine (timer + scoring)
- Firebase authentication and protected routes
- Admin panel for questions and categories

## Part 1: Project Setup

```bash
npx create-next-app@latest testbook-clone --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
cd testbook-clone
npm install firebase framer-motion lucide-react
```

### Folder Structure

```text
src/
  app/
    admin/
    exam-category/
      [category]/
    login/
    signup/
    mock-test/[category]/
    results/
  components/
    Navbar.tsx
    Footer.tsx
    CategoryGrid.tsx
    TestSeriesSection.tsx
    LiveClasses.tsx
    ProtectedRoute.tsx
  context/
    AuthContext.tsx
  lib/
    firebase.ts
    constants.ts
  types/
    index.ts
```

## Part 2: Firebase Setup (Step-by-Step)


> Note: Firebase web configuration is currently hardcoded in `src/lib/firebase.ts` using the values you provided.

1. Create a Firebase project in Firebase Console.
2. Enable **Authentication > Email/Password**.
3. Create **Firestore database** in production mode.
4. Register a web app and copy config to `.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

5. Create Firestore collections:
   - `users`: `uid`, `email`, `role`
   - `questions`: `question`, `options`, `correctAnswer`, `category`, `createdAt`
   - `categories`: `name`, `icon`

6. Suggested Firestore rules:

```txt
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isAdmin() {
      return request.auth != null &&
      get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }

    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }

    match /questions/{docId} {
      allow read: if true;
      allow write: if isAdmin();
    }

    match /categories/{docId} {
      allow read: if true;
      allow write: if isAdmin();
    }
  }
}
```

## Part 3: UI Components

- Navbar with auth actions and admin link.
- Hero section and CTA buttons.
- Exam categories grid.
- Popular test series cards.
- Live classes banner.
- Footer.
- Fully responsive Tailwind-based layout.

## Part 4: Mock Test Engine

Implemented in `src/app/mock-test/[category]/page.tsx`:
- Loads questions from Firestore by category.
- Falls back to seeded demo questions.
- One-by-one MCQ navigation with previous/next.
- 10-minute countdown timer.
- Auto-submit on timer expiry.
- Score + percentage shown in `/results`.

## Part 5: Admin Panel (`/admin`)

Admin-only protected route:
- Add question.
- Edit question.
- Delete question.
- Add exam category.
- Data persisted in Firestore.

## Part 6: Routing + Integration

- `/` Home page
- `/exam-category` list + filter chips
- `/exam-category/[category]` exam listing cards
- `/mock-test/[category]` test attempt page (protected)
- `/results` score view
- `/login`, `/signup`
- `/admin` (admin-only)

## Part 7: Run on Localhost (Step-by-Step)

1. Install dependencies:

```bash
npm install
```

2. Setup environment:

```bash
cp .env.example .env.local
# fill Firebase values
```

3. Start server:

```bash
npm run dev
```

4. Open: `http://localhost:3000`

5. Admin onboarding:
- Signup with email containing `admin` (e.g., `admin@demo.com`) to auto-assign admin role.
- Or manually update role in Firestore `users/{uid}` to `admin`.

## Additional Production Notes

- Add pagination and search for large question banks.
- Add test history collection for analytics.
- Add SSR/edge caching for category pages.
- Add richer RBAC and audit logs.
