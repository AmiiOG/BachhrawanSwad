// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, setPersistence, browserLocalPersistence } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

export const firebaseConfig = {
    apiKey: "AIzaSyCwRty43MIDS2T1BjyVbSP2rwJf7dL-Zdk",
    authDomain: "bachhrawan-swad.firebaseapp.com",
    projectId: "bachhrawan-swad",
    storageBucket: "bachhrawan-swad.firebasestorage.app",
    messagingSenderId: "441423564810",
    appId: "1:441423564810:web:66a8f74eda05cd035a8ff3",
    measurementId: "G-J7NP7R4CMC"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
setPersistence(auth, browserLocalPersistence).catch(() => {});
export const db = getFirestore(app);
export const scriptURL = 'YOUR_GOOGLE_SHEETS_SCRIPT_URL'; // Menu aur Order Backup ke liye
