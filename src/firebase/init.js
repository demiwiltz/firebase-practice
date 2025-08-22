// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAAeCKgP46ZwrAosPWsz9dgARJoTm_5M8U",
  authDomain: "fir-practice-7d6e0.firebaseapp.com",
  projectId: "fir-practice-7d6e0",
  storageBucket: "fir-practice-7d6e0.firebasestorage.app",
  messagingSenderId: "482178822950",
  appId: "1:482178822950:web:e8e3c070c47e76b68ac7e7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth();