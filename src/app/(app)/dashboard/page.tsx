'use client';

import { useState, useEffect, useMemo } from 'react';
import { useAuth } from '@/context/auth-context';
import MoodSelector from '@/components/mood/mood-selector';
import { addMoodEntry, getMoodEntryForDay, getMoodEntries } from '@/lib/firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import type { MoodEntry } from '@/lib/definitions';
import { generateMotivationalQuote } from '@/ai/flows/generate-motivational-quote';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MOOD_MAP } from '@/lib/constants';
import { Loader2, Quote } from 'lucide-react';
import WeeklyMoodChart from '@/components/charts/weekly-mood-chart';
import MoodCounts from '@/components/charts/mood-counts';
import { startOfWeek, endOfWeek } from 'date-fns';

export default function DashboardPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [todaysEntry, setTodaysEntry] = useState<MoodEntry | null>(null);
  const [allEntries, setAllEntries] = useState<MoodEntry[]>([]);
  const [quote, setQuote] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [quoteLoading, setQuoteLoading] = useState(false);

  useEffect(() => {
    if (user) {
        fetchTodaysMood();
        fetchAllMoods();
    }
  }, [user]);

  const fetchTodaysMood = async () => {
    if (!user) return;
    try {
      const entry = await getMoodEntryForDay(user.uid, new Date());
      setTodaysEntry(entry);
      if (entry) {
        fetchQuote(entry.mood);
      }
    } catch (error) {
      toast({ variant: 'destructive', title: 'Error fetching today\'s mood.' });
    } finally {
      setLoading(false);
    }
  };
  
  const fetchAllMoods = async () => {
    if (!user) return;
    try {
        const entries = await getMoodEntries(user.uid);
        setAllEntries(entries);
    } catch (error) {
        toast({ variant: 'destructive', title: 'Error fetching mood history.' });
    }
  };

  const fetchQuote = async (mood: MoodEntry['mood']) => {
    setQuoteLoading(true);
    setQuote('');
    try {
      const result = await generateMotivationalQuote({ mood });
      setQuote(result.quote);
    } catch (error) {
      console.error("Failed to generate quote:", error);
      // Fallback quote
      setQuote("Every day is a new beginning. Take a deep breath, smile, and start again.");
    } finally {
        setQuoteLoading(false);
    }
  };

  const handleMoodSubmit = async (mood: MoodEntry['mood'], note?: string) => {
    if (!user) return;
    setSubmitLoading(true);
    try {
      await addMoodEntry(user.uid, mood, note);
      toast({ title: 'Mood logged successfully!' });
      fetchTodaysMood(); // Refetch to show today's entry
      fetchAllMoods(); // Refetch for charts
    } catch (error) {
      toast({ variant: 'destructive', title: 'Failed to log mood.' });
    } finally {
      setSubmitLoading(false);
    }
  };

  const weeklyEntries = useMemo(() => {
    const now = new Date();
    const start = startOfWeek(now);
    const end = endOfWeek(now);
    return allEntries.filter(entry => {
        const entryDate = entry.createdAt.toDate();
        return entryDate >= start && entryDate <= end;
    });
  }, [allEntries]);
  
  if (loading) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="container mx-auto p-4 md:p-8 space-y-8 mb-16 md:mb-0">
      {todaysEntry ? (
        <div className="grid gap-8 md:grid-cols-2">
            <Card className="flex flex-col justify-center items-center text-center animate-fade-in">
                <CardHeader>
                    <CardTitle className="text-2xl">Today's Mood</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center gap-4">
                    <div className="flex flex-col items-center gap-2">
                        <MOOD_MAP[todaysEntry.mood].Icon className={`h-24 w-24 ${MOOD_MAP[todaysEntry.mood].color}`} />
                        <p className="text-3xl font-bold">{todaysEntry.mood}</p>
                    </div>
                    {todaysEntry.note && (
                        <p className="text-muted-foreground italic">"{todaysEntry.note}"</p>
                    )}
                </CardContent>
            </Card>
            <Card className="flex flex-col justify-center animate-fade-in">
                <CardHeader>
                    <CardTitle>A Thought for You</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow flex items-center justify-center">
                    {quoteLoading ? <Loader2 className="h-6 w-6 animate-spin text-primary"/> : (
                        <blockquote className="space-y-4">
                            <Quote className="h-8 w-8 text-primary" />
                            <p className="text-xl md:text-2xl font-semibold italic">
                                {quote}
                            </p>
                        </blockquote>
                    )}
                </CardContent>
            </Card>
        </div>
      ) : (
        <div className="flex justify-center">
          <MoodSelector onMoodSubmit={handleMoodSubmit} isLoading={submitLoading} />
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <WeeklyMoodChart entries={allEntries} />
          </div>
          <div>
            <MoodCounts entries={weeklyEntries} />
          </div>
      </div>
    </div>
  );
}
