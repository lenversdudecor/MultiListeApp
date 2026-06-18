import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from 'firebase/auth';
// On importe l'instance auth depuis firebase.js — jamais on ne la recrée
import { auth } from '../firebase';

// ── Inscription ──────────────────────────────────────────────────────────────
// Retourne une Promise avec UserCredential si succès
// Lance une erreur avec err.code si échec (email déjà pris, mdp trop court…)
export const signUp = (email, password) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

// ── Connexion ────────────────────────────────────────────────────────────────
export const signIn = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};

// ── Déconnexion ──────────────────────────────────────────────────────────────
// Après l'appel, onAuthStateChanged reçoit null → App.js bascule vers AuthStack
export const logOut = () => {
  return signOut(auth);
};