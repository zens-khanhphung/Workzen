import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import type { Auth } from "firebase/auth";
import { getDatabase } from "firebase/database";
import type { Database } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyApaL0yh2NXKsbx9J81T8eI4CpbC--wR0s",
  authDomain: "taskmanagement-no1.firebaseapp.com",
  databaseURL: "https://taskmanagement-no1-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "taskmanagement-no1",
  storageBucket: "taskmanagement-no1.firebasestorage.app",
  messagingSenderId: "540516852772",
  appId: "1:540516852772:web:bc97b6cb3be888292824b1"
};

const app = initializeApp(firebaseConfig);

export const auth: Auth = getAuth(app);
export const db: Database = getDatabase(app);
