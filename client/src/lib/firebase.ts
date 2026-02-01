// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
// REPLACE WITH YOUR ACTUAL KEYS FROM FIREBASE CONSOLE
const firebaseConfig = {
    apiKey: "AIzaSyCA_CPonWeMRIYeJtW3EFOQXKsQ3WpYYBY",
    authDomain: "agentseva-8f5e4.firebaseapp.com",
    projectId: "agentseva-8f5e4",
    storageBucket: "agentseva-8f5e4.firebasestorage.app",
    messagingSenderId: "832107763547",
    appId: "1:832107763547:web:16f7946c5f56627dfe6c7e",
    measurementId: "G-T9TBZDB8LL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
