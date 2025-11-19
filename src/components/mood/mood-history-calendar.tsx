'use client';

import { useState, useMemo } from 'react';
import { Calendar } from '@/components/ui/calendar';
import type { MoodEntry, Mood } from '@/lib/definitions';
import { MOOD_MAP } from '@/lib/constants';
import { format } from 'date-fns';
import MoodEditDialog from './mood-edit-dialog';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';

type MoodHistoryCalendarProps = {
  entries: MoodEntry[];
  onMutation: () => void;
};

export default function MoodHistoryCalendar({ entries, onMutation }: MoodHistoryCalendarProps) {
  const [selectedEntry, setSelectedEntry] = useState<MoodEntry | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const modifiers = useMemo(() => {
    const moodModifiers: Record<string, Date[]> = {};
    for (const mood of Object.keys(MOOD_MAP)) {
      moodModifiers[mood.toLowerCase()] = [];
    }
    entries.forEach((entry) => {
      moodModifiers[entry.mood.toLowerCase()]?.push(entry.createdAt.toDate());
    });
    return moodModifiers;
  }, [entries]);

  const modifierStyles = useMemo(() => {
    const styles: Record<string, React.CSSProperties> = {};
    Object.values(MOOD_MAP).forEach(mood => {
        const color = mood.color.match(/(\w+)-(\d+)/);
        if (color) {
            styles[mood.name.toLowerCase()] = { 
                backgroundColor: `hsl(var(--secondary))`,
                color: `var(--${color[1]}-${color[2]})`,
                fontWeight: 'bold',
            };
        }
    });
    return styles;
  }, []);

  const handleDayClick = (day: Date) => {
    const clickedDateStr = format(day, 'yyyy-MM-dd');
    const entryForDay = entries.find(
      (entry) => format(entry.createdAt.toDate(), 'yyyy-MM-dd') === clickedDateStr
    );
    if (entryForDay) {
      setSelectedEntry(entryForDay);
      setIsDialogOpen(true);
    }
  };

  return (
    <>
      <Card>
        <CardHeader>
            <CardTitle>Your Mood History</CardTitle>
            <CardDescription>A calendar view of your logged moods. Click a day to see details.</CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center">
        <Calendar
            mode="single"
            modifiers={modifiers}
            modifierStyles={modifierStyles}
            onDayClick={handleDayClick}
            className="p-0"
            />
        </CardContent>
      </Card>
      <MoodEditDialog
        entry={selectedEntry}
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onMutation={onMutation}
      />
    </>
  );
}
