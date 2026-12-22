
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAjFvfzHofRJfmqkdFxMrAj0AZUdiEiE0s",
  authDomain: "portfolio-c853a.firebaseapp.com",
  projectId: "portfolio-c853a",
  storageBucket: "portfolio-c853a.firebasestorage.app",
  messagingSenderId: "810295084200",
  appId: "1:810295084200:web:85b24218719400b5c4ae9d",
};


// Prevent duplicate Firebase initialization
const app = getApps().length === 0
  ? initializeApp(firebaseConfig)
  : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
