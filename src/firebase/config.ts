import { getApp } from '@react-native-firebase/app';
import { getAuth, connectAuthEmulator } from '@react-native-firebase/auth';
import { getFirestore, connectFirestoreEmulator } from '@react-native-firebase/firestore';

// Set EXPO_PUBLIC_USE_FIREBASE_EMULATOR=1 to point at local emulators started via
// `firebase emulators:start --only auth,firestore` instead of the live project.
const useEmulator = process.env.EXPO_PUBLIC_USE_FIREBASE_EMULATOR === '1';

let emulatorsConnected = false;

function connectEmulatorsOnce() {
  if (!useEmulator || emulatorsConnected) return;
  const auth = getAuth(getApp());
  const firestore = getFirestore(getApp());
  connectAuthEmulator(auth, 'http://localhost:9099');
  connectFirestoreEmulator(firestore, 'localhost', 8080);
  emulatorsConnected = true;
}

export function getFirebaseAuth() {
  connectEmulatorsOnce();
  return getAuth(getApp());
}

export function getFirebaseFirestore() {
  connectEmulatorsOnce();
  return getFirestore(getApp());
}
