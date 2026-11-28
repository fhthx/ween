import type { Timestamp } from '@react-native-firebase/firestore';

export interface WeaningPlan {
  id: string;
  userId: string;
  substanceId: string;
  startDate: Timestamp;
  endDate: Timestamp;
  startDosage: number;
  targetDosage: number;
  stepIntervalDays: number;
  stepAmount: number;
  status: 'active' | 'paused' | 'completed' | 'abandoned';
  createdAt: Timestamp;
}
