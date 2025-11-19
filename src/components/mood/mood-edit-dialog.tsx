'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { MOODS, MOOD_MAP } from '@/lib/constants';
import { cn } from '@/lib/utils';
import type { MoodEntry, Mood } from '@/lib/definitions';
import { updateMoodEntry, deleteMoodEntry } from '@/lib/firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Trash2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '../ui/alert-dialog';

type MoodEditDialogProps = {
  entry: MoodEntry | null;
  isOpen: boolean;
  onClose: () => void;
  onMutation: () => void;
};

export default function MoodEditDialog({
  entry,
  isOpen,
  onClose,
  onMutation,
}: MoodEditDialogProps) {
  const [selectedMood, setSelectedMood] = useState<Mood['name'] | null>(entry?.mood || null);
  const [note, setNote] = useState(entry?.note || '');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  if (!entry) return null;

  const handleUpdate = async () => {
    if (!selectedMood) return;
    setIsLoading(true);
    try {
      await updateMoodEntry(entry.id, selectedMood, note);
      toast({ title: 'Success', description: 'Mood entry updated.' });
      onMutation();
      onClose();
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to update mood entry.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    setIsLoading(true);
    try {
      await deleteMoodEntry(entry.id);
      toast({ title: 'Success', description: 'Mood entry deleted.' });
      onMutation();
      onClose();
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to delete mood entry.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const currentMood = entry.mood ? MOOD_MAP[entry.mood] : null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            Edit Mood for{' '}
            {entry.createdAt.toDate().toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
            })}
          </DialogTitle>
          <DialogDescription>
            You can change your mood or update your note.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="flex justify-center gap-2">
            {MOODS.map((mood) => (
              <button
                key={mood.name}
                onClick={() => setSelectedMood(mood.name)}
                className={cn(
                  'flex h-14 w-14 flex-col items-center justify-center rounded-lg border-2 transition-all',
                  selectedMood === mood.name
                    ? 'border-primary shadow-lg scale-110'
                    : 'border-transparent hover:bg-accent/50',
                  `bg-secondary/50`
                )}
              >
                <mood.Icon className={cn('h-7 w-7', mood.color)} />
              </button>
            ))}
          </div>
          <Textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={currentMood ? `Anything on your mind while feeling ${currentMood.name.toLowerCase()}?` : "Add a note..."}
          />
        </div>
        <DialogFooter className="sm:justify-between">
           <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" size="icon" disabled={isLoading}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete your mood entry.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
          <div className="flex gap-2">
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button onClick={handleUpdate} disabled={isLoading}>
              {isLoading ? <Loader2 className="animate-spin" /> : 'Save Changes'}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
