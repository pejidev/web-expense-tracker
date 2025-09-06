import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC3GV2mxa5wcU3H5LqLeDdQoq6PBfVRX2g",
  authDomain: "expense-tracker-ca473.firebaseapp.com",
  projectId: "expense-tracker-ca473",
  storageBucket: "expense-tracker-ca473.firebasestorage.app",
  messagingSenderId: "129336856054",
  appId: "1:129336856054:web:dda79598da57dfbc7d8bd7"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);