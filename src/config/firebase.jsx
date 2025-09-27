
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
apiKey: "AIzaSyAj6mvWuavUwPAO3nCJ5G53TQeQREw3jWo",
  authDomain: "grow-ae0ae.firebaseapp.com",
  projectId: "grow-ae0ae",
  storageBucket: "grow-ae0ae.firebasestorage.app",
  messagingSenderId: "66833363861",
  appId: "1:66833363861:web:38075eceed12154cf6fc9c",
  measurementId: "G-Q2YHQLQW8D"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);
export default app;
