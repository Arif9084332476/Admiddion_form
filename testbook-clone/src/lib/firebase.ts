import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getAnalytics, isSupported } from 'firebase/analytics';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyCXbNMHVT_jHt15s1_v36nxFNqHFfOO3nk',
  authDomain: 'textbook-6a46f.firebaseapp.com',
  projectId: 'textbook-6a46f',
  storageBucket: 'textbook-6a46f.firebasestorage.app',
  messagingSenderId: '141118773938',
  appId: '1:141118773938:web:26a3b3c5cceef0f28cc7ab',
  measurementId: 'G-L0T7Q7N3RP'
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export const initAnalytics = async () => {
  if (typeof window === 'undefined') return null;
  const supported = await isSupported();
  return supported ? getAnalytics(app) : null;
};
