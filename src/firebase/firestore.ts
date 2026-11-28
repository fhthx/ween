import { collection } from '@react-native-firebase/firestore';
import { getFirebaseFirestore } from './config';

export function usersCollection() {
  return collection(getFirebaseFirestore(), 'users');
}

export function substancesCollection(uid: string) {
  return collection(getFirebaseFirestore(), 'users', uid, 'substances');
}

export function intakeLogsCollection(uid: string) {
  return collection(getFirebaseFirestore(), 'users', uid, 'intakeLogs');
}

export function weaningPlansCollection(uid: string) {
  return collection(getFirebaseFirestore(), 'users', uid, 'weaningPlans');
}
