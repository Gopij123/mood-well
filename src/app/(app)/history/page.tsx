'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/auth-context';
import { getMoodEntries } from '@/lib/firebase/firestore';
import type { MoodEntry } from '@/lib/definitions';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import MoodHistoryCalendar from '@/components/mood/mood-history-calendar';

export default function HistoryPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMoods = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const moodEntries = await getMoodEntries(user.uid);
      setEntries(moodEntries);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to fetch mood history.',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMoods();
  }, [user]);
  
  if (loading) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 md:p-8">
      <MoodHistoryCalendar entries={entries} onMutation={fetchMoods} />
    </div>
  );
}
