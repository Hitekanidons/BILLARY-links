// Import the functions you need from the SDKs
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration (replace with your own)
const firebaseConfig = {
  apiKey: "AIzaSyC9vIcLvZXeWqjPrjOTgcdwo3a_W2tQkPw",
  authDomain: "billary-new-shop.firebaseapp.com",
  projectId: "billary-new-shop",
  storageBucket: "billary-new-shop.firebasestorage.app",
  messagingSenderId: "621829578032",
  appId: "1:621829578032:web:a6a9d70f7baa718b517cf5",
  measurementId: "G-NZ0W9YJFSJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);