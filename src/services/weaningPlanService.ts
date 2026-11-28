import { addDoc, doc, serverTimestamp, Timestamp, updateDoc } from '@react-native-firebase/firestore';
import { weaningPlansCollection } from '../firebase/firestore';
import type { WeaningPlan } from '../types';

export async function createWeaningPlan(
  uid: string,
  input: Omit<WeaningPlan, 'id' | 'userId' | 'createdAt' | 'status' | 'startDate' | 'endDate'> & {
    startDate: Date;
    endDate: Date;
  }
) {
  return addDoc(weaningPlansCollection(uid), {
    ...input,
    userId: uid,
    startDate: Timestamp.fromDate(input.startDate),
    endDate: Timestamp.fromDate(input.endDate),
    status: 'active' satisfies WeaningPlan['status'],
    createdAt: serverTimestamp(),
  });
}

export async function setWeaningPlanStatus(
  uid: string,
  planId: string,
  status: WeaningPlan['status']
) {
  return updateDoc(doc(weaningPlansCollection(uid), planId), { status });
}
