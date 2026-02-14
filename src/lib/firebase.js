import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBT3cFqVPAXFvEr02bD9cGj6SL6iusAzRc",
  authDomain: "wl-vs-btid-calc-80256.firebaseapp.com",
  projectId: "wl-vs-btid-calc-80256",
  storageBucket: "wl-vs-btid-calc-80256.firebasestorage.app",
  messagingSenderId: "629728040256",
  appId: "1:629728040256:web:978dc20c79e79e1c1616a5"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
