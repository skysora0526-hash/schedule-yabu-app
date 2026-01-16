import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAv5e2aNbXnfRkuQZZOAhQMKYdAtZMHsk0",
  authDomain: "schedule-5bd02.firebaseapp.com",
  databaseURL: "https://schedule-5bd02-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "schedule-5bd02",
  storageBucket: "schedule-5bd02.firebasestorage.app",
  messagingSenderId: "653373969759",
  appId: "1:653373969759:web:f042e01e4bd089398d12ea",
  measurementId: "G-3JBY2VS315"
};

const app = initializeApp(firebaseConfig);
export default app;
