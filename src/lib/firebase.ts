import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDnu5wAumwxNuWZy4a6r3_ZKFz4JJ5pVzQ",
  authDomain: "socialtrack-21003.firebaseapp.com",
  databaseURL: "https://socialtrack-21003-default-rtdb.firebaseio.com",
  projectId: "socialtrack-21003",
  storageBucket: "socialtrack-21003.firebasestorage.app",
  messagingSenderId: "437398375755",
  appId: "1:437398375755:web:b1bfef3bb849042f952cce",
  measurementId: "G-NSKFNNXS9L"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

async function testConnection() {
  try {
    await getDocFromServer(doc(db, '_connection_test_', 'check'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error("Please check your Firebase configuration or internet connection.");
    }
  }
}

testConnection();
