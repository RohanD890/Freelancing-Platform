// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  GoogleAuthProvider, 
  GithubAuthProvider, 
  browserLocalPersistence, 
  setPersistence,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut
} from "firebase/auth";
import { getFirestore, collection, doc, setDoc } from "firebase/firestore";
import { getStorage } from 'firebase/storage';
import { getDatabase } from 'firebase/database';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAxLI4t7Eqp5aGRR2HqunBff35QysDywws",
  authDomain: "freelancing-fa01e.firebaseapp.com",
  projectId: "freelancing-fa01e",
  storageBucket: "freelancing-fa01e.appspot.com",
  messagingSenderId: "947257900397",
  appId: "1:947257900397:web:a505e8e01d0717e756ae64",
  databaseURL: "https://freelancing-fa01e-default-rtdb.firebaseio.com",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
const auth = getAuth();

// Initialize providers
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

const githubProvider = new GithubAuthProvider();
githubProvider.setCustomParameters({ prompt: 'select_account' });

// Set authentication persistence to LOCAL to prevent logout on page refresh
try {
  setPersistence(auth, browserLocalPersistence);
  console.log("Auth persistence set to LOCAL");
} catch (error) {
  console.error("Error setting auth persistence:", error);
}

const db = getFirestore(app);
const storage = getStorage(app);
const rtdb = getDatabase(app);

// Only connect to emulators if they're explicitly enabled
// Commented out for now to fix authentication issues
/*
if (import.meta.env.VITE_USE_EMULATORS === 'true') {
  connectAuthEmulator(auth, 'http://localhost:9099');
  connectFirestoreEmulator(db, 'localhost', 8080);
  connectStorageEmulator(storage, 'localhost', 9199);
  connectDatabaseEmulator(rtdb, 'localhost', 9000);
}
*/

// Collection references
const usersCollection = collection(db, 'users');
const jobsCollection = collection(db, 'jobs');
const gigsCollection = collection(db, 'gigs');
const messagesCollection = collection(db, 'messages');

// Helper function to create user document
const createUserDocument = async (user, additionalData = {}) => {
  if (!user) return;

  const userRef = doc(db, 'users', user.uid);
  const userData = {
    email: user.email,
    displayName: user.displayName || additionalData.displayName,
    photoURL: user.photoURL,
    createdAt: new Date(),
    ...additionalData
  };

  try {
    await setDoc(userRef, userData, { merge: true });
    return userRef;
  } catch (error) {
    console.error('Error creating user document:', error);
  }
};

export { 
  auth, 
  db, 
  storage, 
  rtdb, 
  googleProvider, 
  githubProvider,
  usersCollection,
  jobsCollection,
  gigsCollection,
  messagesCollection,
  createUserDocument 
};