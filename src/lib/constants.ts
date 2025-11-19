import type { Mood } from '@/lib/definitions';
import { Smile, Frown, Angry, Annoyed, Leaf, Meh } from 'lucide-react';

export const MOODS: Mood[] = [
  { name: 'Happy', Icon: Smile, color: 'text-green-500', value: 5 },
  { name: 'Calm', Icon: Leaf, color: 'text-blue-500', value: 4 },
  { name: 'Neutral', Icon: Meh, color: 'text-gray-500', value: 3 },
  { name: 'Sad', Icon: Frown, color: 'text-indigo-500', value: 2 },
  { name: 'Stressed', Icon: Annoyed, color: 'text-orange-500', value: 2 },
  { name: 'Angry', Icon: Angry, color: 'text-red-500', value: 1 },
];

export const MOOD_MAP = MOODS.reduce((acc, mood) => {
  acc[mood.name] = mood;
  return acc;
}, {} as Record<string, Mood>);
