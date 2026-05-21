import { initializeApp } from "firebase/app";
import { getDatabase, ref, push, onValue, query, orderByChild, limitToLast } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDNPOOOBhBLKJZgpviWktT4otpdxOPoUKA",
  authDomain: "wedding-9417c.firebaseapp.com",
  databaseURL: "https://wedding-9417c-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "wedding-9417c",
  storageBucket: "wedding-9417c.firebasestorage.app",
  messagingSenderId: "758928007467",
  appId: "1:758928007467:web:f8a0da6d022923e81aa56e",
  measurementId: "G-JQD382S3H8"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { db, ref, push, onValue, query, orderByChild, limitToLast };