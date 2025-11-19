import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  Timestamp,
  orderBy,
  doc,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore';
import { startOfDay, endOfDay } from 'date-fns';
import { db } from './config';
import type { MoodEntry, Mood } from '@/lib/definitions';

const MOODS_COLLECTION = 'moods';

export const addMoodEntry = async (userId: string, mood: Mood['name'], note?: string) => {
  try {
    const docRef = await addDoc(collection(db, MOODS_COLLECTION), {
      userId,
      mood,
      note: note || '',
      createdAt: Timestamp.now(),
    });
    return docRef.id;
  } catch (e) {
    console.error('Error adding document: ', e);
    throw new Error('Could not save mood entry.');
  }
};

export const getMoodEntries = async (userId: string): Promise<MoodEntry[]> => {
  const q = query(
    collection(db, MOODS_COLLECTION),
    where('userId', '==', userId),
    orderBy('createdAt', 'desc')
  );

  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(
    (doc) => ({ id: doc.id, ...doc.data() } as MoodEntry)
  );
};

export const getMoodEntryForDay = async (userId: string, date: Date): Promise<MoodEntry | null> => {
    const start = startOfDay(date);
    const end = endOfDay(date);
    
    const q = query(
        collection(db, MOODS_COLLECTION),
        where('userId', '==', userId),
        where('createdAt', '>=', start),
        where('createdAt', '<=', end),
        orderBy('createdAt', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    if (querySnapshot.empty) {
        return null;
    }
    
    const doc = querySnapshot.docs[0];
    return { id: doc.id, ...doc.data() } as MoodEntry;
};

export const updateMoodEntry = async (
  entryId: string,
  newMood: Mood['name'],
  newNote?: string
) => {
  const entryRef = doc(db, MOODS_COLLECTION, entryId);
  try {
    await updateDoc(entryRef, {
      mood: newMood,
      note: newNote || '',
    });
  } catch (e) {
    console.error('Error updating document: ', e);
    throw new Error('Could not update mood entry.');
  }
};

export const deleteMoodEntry = async (entryId: string) => {
  const entryRef = doc(db, MOODS_COLLECTION, entryId);
  try {
    await deleteDoc(entryRef);
  } catch (e) {
    console.error('Error deleting document: ', e);
    throw new Error('Could not delete mood entry.');
  }
};
