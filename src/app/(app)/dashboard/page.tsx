'use client';

import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, Plus, Calendar, TrendingUp, Award } from 'lucide-react';

interface JournalEntry {
  id: string;
  date: string;
  mood: string;
  content: string;
  gratitude?: string[];
}

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [todaysEntry, setTodaysEntry] = useState<JournalEntry | null>(null);
  const [streak, setStreak] = useState(0);
  const [totalEntries, setTotalEntries] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/login');
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user) {
      // Simulate loading data
      setTimeout(() => {
        // Mock data - replace with actual API calls
        setTodaysEntry(null); // Set to null to show "no entry" state
        setStreak(5);
        setTotalEntries(42);
        setIsLoading(false);
      }, 500);
    }
  }, [user]);

  if (loading || isLoading) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="mt-2 text-muted-foreground">Loading your dashboard...</p>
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
          <Card className="flex flex-col justify-center items-center text-center p-8">
            <Calendar className="h-12 w-12 text-primary mb-4" />
            <h2 className="text-2xl font-bold mb-2">Today's Entry</h2>
            <p className="text-muted-foreground mb-4">
              You've already journaled today!
            </p>
            <Button onClick={() => router.push('/journal')}>
              View Entry
            </Button>
          </Card>

          <Card className="flex flex-col justify-center items-center text-center p-8">
            <TrendingUp className="h-12 w-12 text-green-500 mb-4" />
            <h2 className="text-2xl font-bold mb-2">{streak} Day Streak</h2>
            <p className="text-muted-foreground">
              Keep it up! You're doing great.
            </p>
          </Card>
        </div>
      ) : (
        <Card className="flex flex-col justify-center items-center text-center p-8">
          <Calendar className="h-16 w-16 text-muted-foreground mb-4" />
          <h2 className="text-3xl font-bold mb-2">Ready to Journal?</h2>
          <p className="text-muted-foreground mb-6">
            Start your day by reflecting on your thoughts and feelings.
          </p>
          <Button 
            size="lg" 
            onClick={() => router.push('/journal')}
            className="gap-2"
          >
            <Plus className="h-5 w-5" />
            Create Today's Entry
          </Button>
        </Card>
      )}

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Calendar className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Current Streak</p>
              <p className="text-2xl font-bold">{streak} days</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-500/10 rounded-lg">
              <Award className="h-6 w-6 text-blue-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Entries</p>
              <p className="text-2xl font-bold">{totalEntries}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-500/10 rounded-lg">
              <TrendingUp className="h-6 w-6 text-green-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">This Month</p>
              <p className="text-2xl font-bold">12 entries</p>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="text-xl font-bold mb-4">Recent Entries</h3>
        <div className="space-y-3">
          <Button
            variant="ghost"
            className="w-full justify-start text-left"
            onClick={() => router.push('/journal')}
          >
            <Calendar className="h-4 w-4 mr-2" />
            View All Entries
          </Button>
        </div>
      </Card>
    </div>
  );
}
