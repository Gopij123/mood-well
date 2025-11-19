import type { LucideIcon } from 'lucide-react';
import type { Timestamp } from 'firebase/firestore';

export type UserProfile = {
  uid: string;
  email: string | null;
  name: string | null;
};

export type Mood = {
  name: 'Happy' | 'Sad' | 'Angry' | 'Stressed' | 'Calm' | 'Neutral';
  Icon: LucideIcon;
  color: string;
  value: number;
};

export type MoodEntry = {
  id: string;
  userId: string;
  mood: Mood['name'];
  note?: string;
  createdAt: Timestamp;
};
