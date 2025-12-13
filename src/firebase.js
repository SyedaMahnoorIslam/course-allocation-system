
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAuAnR8rTBHNZBwKMwXbLk1RnZJrEtaLRY",
  authDomain: "course-allocation-system-787ef.firebaseapp.com",
  projectId: "course-allocation-system-787ef",
  storageBucket: "course-allocation-system-787ef.appspot.com",
  messagingSenderId: "675218153741",
  appId: "1:675218153741:web:5f267e736734b6ff5a1044",
  measurementId: "G-34LL133WEW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app); 
export const auth = getAuth(app); // <-- Export auth so other files can use it
export default app;
