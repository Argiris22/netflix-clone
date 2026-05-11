import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA77LbI9IEObq0twDBWlARAB3VmK_c2AmM",
  authDomain: "netflix-clone-ea143.firebaseapp.com",
  projectId: "netflix-clone-ea143",
  storageBucket: "netflix-clone-ea143.firebasestorage.app",
  messagingSenderId: "308044597953",
  appId: "1:308044597953:web:168f1d8135bb873102e240",
};

// Αρχικοποίηση του Firebase
const firebaseApp = initializeApp(firebaseConfig);

// Σύνδεση με τις υπηρεσίες
const db = getFirestore(firebaseApp);
const auth = getAuth(firebaseApp);

export { auth };
export default db;
