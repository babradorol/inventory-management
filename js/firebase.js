import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBTbM1qQljjzVAZU4zEdthk5xczQ4s0oMA",
  authDomain: "inventory-38af0.firebaseapp.com",
  databaseURL: "https://inventory-38af0-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "inventory-38af0",
  storageBucket: "inventory-38af0.firebasestorage.app",
  messagingSenderId: "1033200661562",
  appId: "1:1033200661562:web:54cf68bc4b3aab4360f103"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const database = getDatabase(app);

export { auth, database };