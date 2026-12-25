import { initializeApp } from "firebase/app";
import {
  getAuth,
  updateProfile,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signOut,
} from "firebase/auth";
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  onSnapshot,
  deleteDoc,
} from "firebase/firestore";
import type { Row } from "./data";
const app = initializeApp({
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
});
const auth = getAuth(app),
  db = getFirestore(app);
export async function login(
  mode: string,
  email: string,
  password: string,
  hospital: string,
) {
  if (mode === "Reset password") {
    await sendPasswordResetEmail(auth, email);
    return "Check your email for reset instructions.";
  }
  if (mode === "Register hospital") {
    const { user } = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );
    await updateProfile(user, { displayName: hospital });
    await sendEmailVerification(user);
    await signOut(auth);
    return "Verify your email before logging in.";
  }
  const { user } = await signInWithEmailAndPassword(auth, email, password);
  if (!user.emailVerified) {
    await signOut(auth);
    throw Error("Verify your email first.");
  }
  return { name: user.displayName || "Hospital", uid: user.uid };
}
const records = (uid: string) => collection(db, "hospitals", uid, "records");
export function watch(
  uid: string,
  receive: (r: Row[]) => void,
  error: () => void,
) {
  return onSnapshot(
    records(uid),
    (snap) => receive(snap.docs.map((d) => d.data() as Row)),
    error,
  );
}
export function save(uid: string, r: Row, remove: boolean) {
  const ref = doc(records(uid), r.id);
  return remove ? deleteDoc(ref) : setDoc(ref, r);
}
export function logout() {
  return signOut(auth);
}
