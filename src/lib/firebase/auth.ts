'use client';
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  type User,
  type Auth,
  GoogleAuthProvider,
  signInWithPopup,
} from 'firebase/auth';
import { app } from './config';
import type { UserProfile } from '@/lib/definitions';

export const auth: Auth = getAuth(app);

export const signUp = (email: string, password: string) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

export const signIn = (email: string, password: string) => {
  return signInWithEmailAndPassword(auth, email, password);
};

export const signInWithGoogle = () => {
  const provider = new GoogleAuthProvider();
  return signInWithPopup(auth, provider);
};

export const signOut = () => {
  return firebaseSignOut(auth);
};

export const handleAuthStateChanges = (
  callback: (user: UserProfile | null) => void
) => {
  return onAuthStateChanged(auth, (user: User | null) => {
    if (user) {
      const userProfile: UserProfile = {
        uid: user.uid,
        email: user.email,
        name: user.displayName,
      };
      callback(userProfile);
    } else {
      callback(null);
    }
  });
};
