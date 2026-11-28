import type { Timestamp } from '@react-native-firebase/firestore';

export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  timezone?: string;
  unitsPreference?: 'metric' | 'imperial';
  createdAt: Timestamp;
}
