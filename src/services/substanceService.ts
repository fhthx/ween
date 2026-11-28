import { addDoc, deleteDoc, doc, serverTimestamp, updateDoc } from '@react-native-firebase/firestore';
import { substancesCollection } from '../firebase/firestore';
import type { Substance } from '../types';

export async function createSubstance(
  uid: string,
  input: Omit<Substance, 'id' | 'userId' | 'createdAt' | 'archivedAt'>
) {
  return addDoc(substancesCollection(uid), {
    ...input,
    userId: uid,
    createdAt: serverTimestamp(),
    archivedAt: null,
  });
}

export async function archiveSubstance(uid: string, substanceId: string) {
  return updateDoc(doc(substancesCollection(uid), substanceId), {
    archivedAt: serverTimestamp(),
  });
}

export async function deleteSubstance(uid: string, substanceId: string) {
  return deleteDoc(doc(substancesCollection(uid), substanceId));
}
