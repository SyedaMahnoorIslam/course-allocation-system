// src/services/authService.js
import { auth } from "../firebase"; // <-- make sure the path is correct
import { signInWithEmailAndPassword, sendPasswordResetEmail } from "firebase/auth";

export const loginUser = async (email, password) => {
  return await signInWithEmailAndPassword(auth, email, password);
};

export const forgetPassword = async (email) => {
  return await sendPasswordResetEmail(auth, email);
};


