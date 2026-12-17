// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {
  FacebookAuthProvider,
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC0Srtz1IGNRkQq49S5GN08OIRGWojmx1c",
  authDomain: "lunchbox-6d803.firebaseapp.com",
  projectId: "lunchbox-6d803",
  storageBucket: "lunchbox-6d803.firebasestorage.app",
  messagingSenderId: "506575840859",
  appId: "1:506575840859:web:2c14e5c1ce43d1fbfc017e",
  measurementId: "G-79H73KLKYW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const signInWithGoogle = () =>
  signInWithPopup(auth, new GoogleAuthProvider());

export const signInWithFacebook = () =>
  signInWithPopup(auth, new FacebookAuthProvider());