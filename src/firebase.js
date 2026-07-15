// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyBJgo7cy5xUhbCKqmfZwRbweTSX8QW6KSQ",
    authDomain: "react-ecsite-a388e.firebaseapp.com",
    projectId: "react-ecsite-a388e",
    storageBucket: "react-ecsite-a388e.firebasestorage.app",
    messagingSenderId: "449308632614",
    appId: "1:449308632614:web:09f08f5b565710c0faa8e7"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
