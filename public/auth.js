// Login / admin check ke helpers. Admin = Firestore me admins/{uid} document.
import { auth, db } from "./firebase.js";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Auth ka pehla jawab aane tak ruko, phir current user (ya null) do.
export function currentUserOnce() {
  return new Promise((resolve) => {
    const stop = onAuthStateChanged(auth, (user) => {
      stop();
      resolve(user);
    });
  });
}

export async function isAdmin(uid) {
  try {
    const snap = await getDoc(doc(db, "admins", uid));
    return snap.exists();
  } catch (e) {
    return false;
  }
}

// Customer pages ke liye: login nahi hai to login page par bhejo.
export async function requireLogin(loginUrl = "/login") {
  const user = await currentUserOnce();
  if (!user) {
    location.replace(loginUrl + "?next=" + encodeURIComponent(location.pathname));
    return null;
  }
  return user;
}

// Admin pages ke liye: admin nahi hai to admin login par bhejo.
export async function requireAdmin(loginUrl = "/admin/login") {
  const user = await currentUserOnce();
  if (!user || !(await isAdmin(user.uid))) {
    location.replace(loginUrl + "?next=" + encodeURIComponent(location.pathname));
    return null;
  }
  return user;
}

// Email + password se login. Admin nahi nikla to turant logout karke error.
export async function adminLogin(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  if (!(await isAdmin(cred.user.uid))) {
    await signOut(auth);
    throw new Error("NOT_ADMIN");
  }
  return cred.user;
}

export const logout = () => signOut(auth);
