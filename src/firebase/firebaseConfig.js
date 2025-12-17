import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCcd-MVo25oM-S3E0TgdEiCXcKOvKTTPtE",
  authDomain: "itrax-0407.firebaseapp.com",
  databaseURL: "https://itrax-0407-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "itrax-0407",
  storageBucket: "itrax-0407.appspot.com",
  messagingSenderId: "25761617820",
  appId: "1:25761617820:web:a132d07753cf3a2c6d9a59",
  measurementId: "G-F579F2Y4L3"
};

const app = initializeApp(firebaseConfig);

// 🔐 Auth
export const auth = getAuth(app);

// 📡 Realtime Database (already used by you)
export const realtimeDb = getDatabase(app);

// 📊 Firestore (NEW – for IP search history)
export const firestoreDb = getFirestore(app);
