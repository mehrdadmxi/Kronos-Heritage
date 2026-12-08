import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getFirestore, doc, setDoc, getDoc, Firestore } from 'firebase/firestore';
import { LanguageCode } from '../types/i18n';
import firebaseConfig from '../../firebase-applet-config.json';

let app: FirebaseApp | null = null;
let db: Firestore | null = null;
let isFirebaseInitialized = false;

// Attempt to load Firebase config if provisioned
function initFirebase() {
  if (isFirebaseInitialized && db) return { app, db, isReady: true };

  try {
    if (firebaseConfig && firebaseConfig.projectId && firebaseConfig.projectId !== 'remixed-project-id' && firebaseConfig.projectId.trim() !== '') {
      if (!getApps().length) {
        app = initializeApp(firebaseConfig);
      } else {
        app = getApps()[0];
      }
      db = getFirestore(app, firebaseConfig.firestoreDatabaseId || '(default)');
      isFirebaseInitialized = true;
      console.log('Firebase Firestore initialized successfully.');
      return { app, db, isReady: true };
    }
  } catch (err) {
    console.warn('Firebase initialization note (local storage active):', err);
    isFirebaseInitialized = false;
  }
  return { app: null, db: null, isReady: false };
}

// User unique local ID
export function getOrCreateUserId(): string {
  let uid = localStorage.getItem('kronos_user_id');
  if (!uid) {
    uid = 'user_' + Math.random().toString(36).substring(2, 12) + '_' + Date.now().toString(36);
    localStorage.setItem('kronos_user_id', uid);
  }
  return uid;
}

// Save user language preference to Firebase (with LocalStorage fallback)
export async function persistUserLanguage(language: LanguageCode, options?: { audioSpeed?: number; theme?: 'light' | 'dark' }) {
  const userId = getOrCreateUserId();
  const payload = {
    userId,
    language,
    audioSpeed: options?.audioSpeed ?? 1.0,
    theme: options?.theme ?? 'light',
    updatedAt: new Date().toISOString(),
  };

  // Always persist locally first for instant zero-latency loading
  localStorage.setItem('heritage_lang', language);
  localStorage.setItem('kronos_user_pref', JSON.stringify(payload));

  // If Firebase is available, sync to Firestore
  try {
    const { db: firestoreDb, isReady } = initFirebase();
    if (isReady && firestoreDb) {
      const userDocRef = doc(firestoreDb, 'userPreferences', userId);
      await setDoc(userDocRef, payload, { merge: true });
      return { synced: true, provider: 'firebase' as const };
    }
  } catch (error) {
    console.warn('Firestore sync note (local storage active):', error);
  }

  return { synced: true, provider: 'local' as const };
}

// Read user language preference
export async function fetchUserLanguage(): Promise<{ language: LanguageCode; provider: 'firebase' | 'local' } | null> {
  const localPref = localStorage.getItem('heritage_lang') as LanguageCode | null;
  const userId = getOrCreateUserId();

  try {
    const { db: firestoreDb, isReady } = initFirebase();
    if (isReady && firestoreDb) {
      const docSnap = await getDoc(doc(firestoreDb, 'userPreferences', userId));
      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data.language) {
          localStorage.setItem('heritage_lang', data.language);
          return { language: data.language as LanguageCode, provider: 'firebase' };
        }
      }
    }
  } catch (err) {
    console.warn('Firestore fetch fallback to local:', err);
  }

  if (localPref) {
    return { language: localPref, provider: 'local' };
  }

  return null;
}

// Check Firebase sync status
export async function getFirebaseStatus(): Promise<{ isConnected: boolean; message: string }> {
  try {
    const { isReady } = initFirebase();
    if (isReady) {
      return { isConnected: true, message: 'Connected & Synced with Cloud Firestore' };
    }
  } catch {
    // Ignore error
  }
  return { isConnected: false, message: 'Local storage active (Ready to link to Firebase)' };
}
