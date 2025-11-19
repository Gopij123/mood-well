'use client';

import { useMemo } from 'react';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { format, subDays, startOfWeek, addDays, eachDayOfInterval } from 'date-fns';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { MoodEntry } from '@/lib/definitions';
import { MOOD_MAP } from '@/lib/constants';

type WeeklyMoodChartProps = {
  entries: MoodEntry[];
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const moodInfo = MOOD_MAP[data.moodName];
    if (!moodInfo) return null;

    return (
      <div className="rounded-lg border bg-background p-2 shadow-sm">
        <div className="flex items-center gap-2">
            <moodInfo.Icon className={`h-5 w-5 ${moodInfo.color}`} />
            <p className="font-bold">{moodInfo.name}</p>
        </div>
        <p className="text-sm text-muted-foreground">{label}</p>
      </div>
    );
  }
  return null;
};

export default function WeeklyMoodChart({ entries }: WeeklyMoodChartProps) {
  const chartData = useMemo(() => {
    const now = new Date();
    const start = startOfWeek(now);
    const end = addDays(start, 6);
    const weekDays = eachDayOfInterval({ start, end });

    return weekDays.map(day => {
      const dayString = format(day, 'yyyy-MM-dd');
      const entryForDay = entries.find(
        (entry) => format(entry.createdAt.toDate(), 'yyyy-MM-dd') === dayString
      );
      
      return {
        name: format(day, 'EEE'),
        moodValue: entryForDay ? MOOD_MAP[entryForDay.mood].value : 0,
        moodName: entryForDay ? entryForDay.mood : 'No Entry'
      };
    });
  }, [entries]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Weekly Mood</CardTitle>
        <CardDescription>A look at your mood fluctuations over the current week.</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="name"
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              domain={[0, 5]}
              ticks={[1, 2, 3, 4, 5]}
              tickFormatter={(value) => ['😡', '😔', '😐', '😌', '😄'][value - 1] || ''}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(var(--secondary))' }} />
            <Bar dataKey="moodValue" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
