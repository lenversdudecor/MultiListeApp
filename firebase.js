// ─── IMPORTS SDK FIREBASE ──────────────────────────────────────────────────
import { initializeApp }                  from 'firebase/app';
import { initializeAuth,
         getReactNativePersistence }       from 'firebase/auth';
import { getFirestore }                  from 'firebase/firestore';
import AsyncStorage                       from '@react-native-async-storage/async-storage';

const firebaseConfig = {
apiKey: "AIzaSyC7EeD3FR6Bb2ZPMjw1yD8ZK0bKwabtobE",
  authDomain: "multilisteapp.firebaseapp.com",
  projectId: "multilisteapp",
  storageBucket: "multilisteapp.firebasestorage.app",
  messagingSenderId: "791460647707",
  appId: "1:791460647707:web:5816543c6ce3feae08f9be",
  measurementId: "G-W109DY5S0J"
};

const app = initializeApp(firebaseConfig);

const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

const db = getFirestore(app);

export { auth, db };