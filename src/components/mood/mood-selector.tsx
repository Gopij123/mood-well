'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { MOODS } from '@/lib/constants';
import { cn } from '@/lib/utils';
import type { Mood } from '@/lib/definitions';
import { Loader2 } from 'lucide-react';

type MoodSelectorProps = {
  onMoodSubmit: (mood: Mood['name'], note?: string) => Promise<void>;
  isLoading: boolean;
};

export default function MoodSelector({ onMoodSubmit, isLoading }: MoodSelectorProps) {
  const [selectedMood, setSelectedMood] = useState<Mood['name'] | null>(null);
  const [note, setNote] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMood) return;
    onMoodSubmit(selectedMood, note);
  };

  return (
    <Card className="w-full max-w-2xl animate-fade-in-up">
      <CardHeader>
        <CardTitle className="text-2xl">How are you feeling today?</CardTitle>
        <CardDescription>Select a mood and add a note about your day.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-4">
            {MOODS.map((mood) => (
              <button
                type="button"
                key={mood.name}
                onClick={() => setSelectedMood(mood.name)}
                className={cn(
                  'flex h-20 w-full flex-col items-center justify-center rounded-xl border-2 p-2 transition-all duration-200',
                  selectedMood === mood.name
                    ? 'border-primary shadow-lg scale-105'
                    : 'border-transparent hover:bg-accent/50',
                  'bg-secondary/50 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2'
                )}
                aria-pressed={selectedMood === mood.name}
              >
                <mood.Icon className={cn('h-8 w-8', mood.color)} />
                <span className="mt-2 text-xs font-medium">{mood.name}</span>
              </button>
            ))}
          </div>
          <Textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={selectedMood ? `Anything on your mind while feeling ${selectedMood.toLowerCase()}?` : "Add a note... (optional)"}
            rows={3}
            disabled={!selectedMood}
            className="transition-opacity"
          />
          <Button
            type="submit"
            className="w-full"
            disabled={!selectedMood || isLoading}
            size="lg"
          >
            {isLoading ? (
              <Loader2 className="animate-spin" />
            ) : (
              'Log My Mood'
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
