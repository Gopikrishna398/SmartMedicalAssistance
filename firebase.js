import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB5Oo0PbtvzqhTWMP0Y21yHtMfgrvjm3V4",
  authDomain: "medical-prescription-0840.firebaseapp.com",
  projectId: "medical-prescription-0840",
  storageBucket: "medical-prescription-0840.firebasestorage.app",
  messagingSenderId: "668319574672",
  appId: "1:668319574672:web:b569c5891582eff3138615"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);