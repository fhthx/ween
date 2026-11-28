import { addDoc, serverTimestamp, Timestamp } from '@react-native-firebase/firestore';
import { intakeLogsCollection } from '../firebase/firestore';
import type { IntakeLog } from '../types';

export async function logIntake(
  uid: string,
  input: {
    substanceId: string;
    amount: number;
    unit: string;
    loggedAt?: Date;
    source: IntakeLog['source'];
    note?: string;
  }
) {
  return addDoc(intakeLogsCollection(uid), {
    userId: uid,
    substanceId: input.substanceId,
    amount: input.amount,
    unit: input.unit,
    loggedAt: input.loggedAt ? Timestamp.fromDate(input.loggedAt) : serverTimestamp(),
    createdAt: serverTimestamp(),
    source: input.source,
    note: input.note,
  });
}
