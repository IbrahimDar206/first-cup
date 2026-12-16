import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyAXeKYK2CliAWXaV7n266LIO70p3VjawuU",
    authDomain: "first-cup-admin.firebaseapp.com",
    projectId: "first-cup-admin",
    storageBucket: "first-cup-admin.firebasestorage.app",
    messagingSenderId: "1029440620675",
    appId: "1:1029440620675:web:f201676a757f6ec4f773b6"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);
