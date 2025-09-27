// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// ✅ Your Firebase config (from console)
const firebaseConfig = {
  apiKey: "AIzaSyBIosRp1Fv3Uy0BqvAqTNBYHMwsXxt2ltM",
  authDomain: "login-auth-7d1fb.firebaseapp.com",
  projectId: "login-auth-7d1fb",
  storageBucket: "login-auth-7d1fb.appspot.com",   
  messagingSenderId: "199895974457",
  appId: "1:199895974457:web:1cb2d4b92d3b9fc83e43e8"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Initialize Firebase Authentication
export const auth = getAuth(app);

//export default app;//
