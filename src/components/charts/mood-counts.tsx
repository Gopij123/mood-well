'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MOODS } from '@/lib/constants';
import type { MoodEntry } from '@/lib/definitions';
import { useMemo } from 'react';

type MoodCountsProps = {
  entries: MoodEntry[];
};

export default function MoodCounts({ entries }: MoodCountsProps) {
  const counts = useMemo(() => {
    return MOODS.map(mood => {
        const count = entries.filter(entry => entry.mood === mood.name).length;
        return { ...mood, count };
    });
  }, [entries]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Weekly Mood Summary</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {counts.map(({ name, Icon, color, count }) => (
            <div key={name} className="flex items-center gap-3 rounded-lg bg-secondary/50 p-3">
              <Icon className={`h-8 w-8 shrink-0 ${color}`} />
              <div>
                <div className="text-2xl font-bold">{count}</div>
                <div className="text-sm text-muted-foreground">{name}</div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
