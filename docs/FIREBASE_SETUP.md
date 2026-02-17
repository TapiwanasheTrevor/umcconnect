# Firebase Setup Instructions

## Firebase Project Created

Your Firebase project has been created:
- **Project ID**: `umc-connect-app`
- **Project Name**: UMC Connect
- **Console URL**: https://console.firebase.google.com/project/umc-connect-app/overview

## Setup Steps

### 1. Enable Firebase Services

Visit the Firebase Console and enable the following services:

1. **Authentication**
   - Go to Authentication > Sign-in method
   - Enable Email/Password provider

2. **Firestore Database**
   - Go to Firestore Database
   - Click "Create database"
   - Start in production mode (rules are already configured in `firestore.rules`)
   - Choose your preferred location

3. **Cloud Messaging (FCM)**
   - Already enabled by default
   - Used for push notifications

4. **Realtime Database** (Optional)
   - If you want to use Realtime Database for real-time features
   - Go to Realtime Database and create database

### 2. Download Service Account Credentials

1. Go to Project Settings > Service Accounts
2. Click "Generate new private key"
3. Save the JSON file as `firebase-credentials.json`
4. Move it to `storage/app/firebase-credentials.json`

**Important**: Add `storage/app/firebase-credentials.json` to `.gitignore` (already done)

### 3. Get Web App Configuration

1. Go to Project Settings > General
2. Scroll down to "Your apps"
3. Click "Add app" > Web (</>) icon
4. Register your app (name: "UMC Connect Web")
5. Copy the Firebase config object

### 4. Update Environment Variables

Add the following to your `.env` file:

```env
# Backend Firebase (Service Account)
FIREBASE_CREDENTIALS=storage/app/firebase-credentials.json
FIREBASE_DATABASE_URL=https://umc-connect-app-default-rtdb.firebaseio.com
FIREBASE_PROJECT_ID=umc-connect-app
FIREBASE_STORAGE_BUCKET=umc-connect-app.appspot.com

# Frontend Firebase (Web Config)
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=umc-connect-app.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=umc-connect-app
VITE_FIREBASE_STORAGE_BUCKET=umc-connect-app.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
VITE_FIREBASE_MEASUREMENT_ID=your-measurement-id
```

### 5. Deploy Firestore Rules

Deploy the security rules to Firebase:

```bash
firebase deploy --only firestore:rules
firebase deploy --only firestore:indexes
```

### 6. Test Firebase Connection

Test that Laravel can connect to Firebase:

```php
php artisan tinker

// Test Firebase Auth
app(\Kreait\Firebase\Contract\Auth::class)->listUsers();

// Test Firestore
app(\Kreait\Firebase\Contract\Firestore::class)->database()->collections();
```

## Firebase Structure

### Firestore Collections

- **messages** - Direct messages between users
  - Fields: sender_id, receiver_id, content, created_at, is_read

- **conversations** - Conversation threads
  - Fields: participants (array), last_message, last_message_at

- **online_status** - User online/offline status
  - Fields: user_id, is_online, last_seen

- **typing** - Typing indicators
  - Fields: conversation_id, user_id, is_typing

## Frontend Integration

Create a Firebase configuration file in your frontend:

```typescript
// resources/js/config/firebase.ts
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getMessaging } from 'firebase/messaging';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const messaging = getMessaging(app);
```

## Security Notes

- Never commit `firebase-credentials.json` to version control
- Keep your Firebase API keys secure
- Firestore rules are configured to restrict access to authenticated users only
- Users can only read/write their own messages
