import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBrdN8kYXk3DiWvAwqN7bzKDcWIrAmI8zM",
    authDomain: "resturant-31a2f.firebaseapp.com",
    projectId: "resturant-31a2f",
    storageBucket: "resturant-31a2f.firebasestorage.app",
    messagingSenderId: "627090926143",
    appId: "1:627090926143:web:38ea7f297b0088bdb2e68a",
    measurementId: "G-R2VCEM1W1V"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
