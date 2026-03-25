import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB95dVlsCEX9Ic4CHH2mzNF3viqIcBoJRs",
  authDomain: "birthday-site-c33b4.firebaseapp.com",
  projectId: "birthday-site-c33b4",
  storageBucket: "birthday-site-c33b4.firebasestorage.app",
  messagingSenderId: "354254931101",
  appId: "1:354254931101:web:3e7f634ad369f07a480074",
};

const app = initializeApp(firebaseConfig);

// 🔥 THIS IS WHAT WE NEED
export const db = getFirestore(app);