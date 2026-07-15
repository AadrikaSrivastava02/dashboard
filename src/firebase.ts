// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyB9oUhsaj7DlGzN_larkYfLKyFi8vPhjLs",
    authDomain: "admin-dashboard-ac7fc.firebaseapp.com",
    projectId: "admin-dashboard-ac7fc",
    storageBucket: "admin-dashboard-ac7fc.firebasestorage.app",
    messagingSenderId: "40738007775",
    appId: "1:40738007775:web:413d288082264514f4d76a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);