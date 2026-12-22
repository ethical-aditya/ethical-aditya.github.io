import { initializeApp } from "firebase/app";
import { initializeFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAjFvfzHofRJfmqkdFxMrAj0AZUdiEiE0s",
  authDomain: "portfolio-c853a.firebaseapp.com",
  projectId: "portfolio-c853a",
  storageBucket: "portfolio-c853a.firebasestorage.app",
  messagingSenderId: "810295084200",
  appId: "1:810295084200:web:85b24218719400b5c4ae9d",
};

const app = initializeApp(firebaseConfig);
export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
  useFetchStreams: false,
});


// Prevent duplicate Firebase initialization
const app = getApps().length === 0
  ? initializeApp(firebaseConfig)
  : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
