# StudyFlow 🎓

StudyFlow is a comprehensive academic dashboard and progress tracker designed for students and developers. It helps you manage and track your preparation for Data Structures & Algorithms (DSA) interviews and Quantitative Aptitude tests, featuring interactive analytics and LeetCode-style progress visualization.

## ✨ Features

- **Dashboard Analytics**: Track your overall prep progress with visual gauges, activity calendars, and dynamic LeetCode-style concentric rings showing difficulty-based statistics.
- **DSA Practice Tracker**: Keep track of algorithm patterns and questions. Mark problems as complete, customize their difficulty (Easy, Medium, Hard), and track your mastery.
- **Aptitude Preparation**: Structured tracking for quantitative and logical reasoning topics.
- **Dark/Light Mode**: Full theme customization seamlessly integrated across all components.
- **Authentication**: Secure Google Sign-In powered by Firebase Authentication.
- **Cloud Sync**: All progress and customized problem difficulties are synced to Firestore perfectly in real-time.

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Backend / Database**: Firebase (Authentication & Cloud Firestore)
- **Icons & Animation**: Lucide React, Motion (Framer)
- **Charts**: React Activity Calendar

## 🚀 Getting Started

### 1. Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v18 or higher) and `npm` installed.

### 2. Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/yourusername/studyflow.git
cd studyflow
npm install
```

### 3. Environment Variables

This project uses Firebase. You will need to create a project in the [Firebase Console](https://console.firebase.google.com/) and enable **Authentication (Google Provider)** and **Cloud Firestore**.

Duplicate the example environment file:

```bash
cp .env.example .env.local
```

Open `.env.local` and fill in your Firebase configuration values:

```env
VITE_FIREBASE_PROJECT_ID="your-project-id"
VITE_FIREBASE_APP_ID="your-app-id"
VITE_FIREBASE_API_KEY="your-api-key"
VITE_FIREBASE_AUTH_DOMAIN="your-auth-domain"
VITE_FIREBASE_DATABASE_ID="your-database-id"
VITE_FIREBASE_STORAGE_BUCKET="your-storage-bucket"
VITE_FIREBASE_MESSAGING_SENDER_ID="your-messaging-sender-id"
```

### 4. Running Locally

Start the Vite development server:

```bash
npm run dev
```

Your app should now be running on `http://localhost:3000` (or the port specified in your terminal).

## 🌍 Deployment (Vercel)

StudyFlow is optimized for zero-config deployment on Vercel:

1. Push your code to a GitHub repository. (Your `.env.local` credentials are safely ignored by `.gitignore`).
2. Log in to [Vercel](https://vercel.com/) and click **Add New > Project**.
3. Import your GitHub repository. Vercel will automatically detect the **Vite/React** environment.
4. Open the **Environment Variables** section in the Vercel deployment screen.
5. Add all the `VITE_FIREBASE_*` keys from your `.env.local` file.
6. Click **Deploy**.

## 🛡️ Security Rules

If you are setting up your own Firestore database, ensure you deploy the provided security rules to protect user data. The necessary rules are documented in `firestore.rules`.

---

Built with ❤️ for academic and interview preparation.
