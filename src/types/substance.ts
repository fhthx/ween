import type { Timestamp } from '@react-native-firebase/firestore';

export type SubstanceCategory =
  | 'supplement'
  | 'stimulant'
  | 'nicotine'
  | 'cannabis'
  | 'alcohol'
  | 'other';

export interface Substance {
  id: string;
  userId: string;
  name: string;
  category: SubstanceCategory;
  dosageUnit: string;
  defaultDosage?: number;
  schedule?: 'daily' | 'weekly' | 'monthly' | 'as-needed';
  isSensitive: boolean;
  color?: string;
  icon?: string;
  createdAt: Timestamp;
  archivedAt?: Timestamp | null;
}
