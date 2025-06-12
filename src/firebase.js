import { initializeApp } from "firebase/app";

import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore, doc, setDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAdnFirGmCPI7CrtWgECdu8_D_KfIMiFJg",
  authDomain: "financely-rec-a1c40.firebaseapp.com",
  projectId: "financely-rec-a1c40",
  storageBucket: "financely-rec-a1c40.firebasestorage.app",
  messagingSenderId: "103282441208",
  appId: "1:103282441208:web:0e98052db0ab09d630b40d",
  measurementId: "G-8FPT38P6Y3"
}; 

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
export { db, auth, provider, doc, setDoc };