// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAv0-rAUdXRe26Zfa8u-UozPYa3XOOGxM4",
  authDomain: "admin-41125.firebaseapp.com",
  databaseURL: "https://admin-41125-default-rtdb.firebaseio.com",
  projectId: "admin-41125",
  storageBucket: "admin-41125.firebasestorage.app",
  messagingSenderId: "884890459058",
  appId: "1:884890459058:web:c4605b0b39c694f21fa2ab",
  measurementId: "G-30X0F0HK3V"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };