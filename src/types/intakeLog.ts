import type { Timestamp } from '@react-native-firebase/firestore';

export interface IntakeLog {
  id: string;
  userId: string;
  substanceId: string;
  amount: number;
  unit: string;
  loggedAt: Timestamp;
  createdAt: Timestamp;
  source: 'app' | 'widget';
  note?: string;
}
