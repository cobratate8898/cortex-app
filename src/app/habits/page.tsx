
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Plus, Flame, Calendar, Trophy, ChevronRight, Loader2 } from 'lucide-react';
import { db } from '@/lib/firebase';
import { useAuth } from '@/context/auth-context';
import { collection, query, where, getDocs, setDoc, doc, Timestamp, onSnapshot } from 'firebase/firestore';

const DEFAULT_HABITS = [
  { id: '1', label: 'Mindful Morning Breathing', category: 'Mental', target: 15 },
  { id: '2', label: 'Reading Psychology Fact', category: 'Growth', target: 10 },
  { id: '3', label: 'Daily Reflection Journal', category: 'Awareness', target: 30 },
  { id: '4', label: 'Limit Screen Time (1h)', category: 'Focus', target: 7 },
];

export default function HabitsPage() {
  const { user } = useAuth();
  const [habits, setHabits] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const today = new Date().toISOString().split('T')[0];
    const habitsRef = collection(db, 'user_habits');
    const q = query(habitsRef, where('userId', '==', user.uid));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const userHabits = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      const combined = DEFAULT_HABITS.map(def => {
        const found = userHabits.find(uh => uh.id === def.id);
        return {
          ...def,
          done: found ? found.lastDone === today : false,
          streak: found ? found.streak || 0 : 0
        };
      });

      setHabits(combined);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const toggleHabit = async (habitId: string) => {
    if (!user) return;
    const today = new Date().toISOString().split('T')[0];
    const habit = habits.find(h => h.id === habitId);
    if (!habit) return;

    const habitRef = doc(db, 'user_habits', habitId);
    
    // Toggle logic
    const isNowDone = !habit.done;
    await setDoc(habitRef, {
      userId: user.uid,
      lastDone: isNowDone ? today : '',
      streak: isNowDone ? habit.streak + 1 : Math.max(0, habit.streak - 1),
      updatedAt: Timestamp.now()
    }, { merge: true });
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <Loader2 className="w-8 h-8 animate-spin text-primary" />
    </div>
  );

  return (
    <div className="min-h-screen bg-background p-6 space-y-8 pb-32">
      <header className="flex items-center justify-between pt-2">
        <div className="space-y-1">
          <h1 className="text-3xl font-headline font-semibold">Habit Engine</h1>
          <p className="text-muted-foreground text-sm">Consistent neurons build strong minds.</p>
        </div>
        <Button size="icon" className="rounded-full shadow-lg shadow-primary/20">
          <Plus className="w-6 h-6" />
        </Button>
      </header>

      <div className="max-w-2xl mx-auto space-y-6">
        <Card className="glass-card border-none bg-gradient-to-br from-primary/10 to-transparent">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-headline">Weekly Consistency</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center text-sm">
              <div className="flex gap-1">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                  <div key={i} className={`w-8 h-8 rounded-lg flex items-center justify-center border ${i < 4 ? 'bg-primary/20 border-primary/40 text-primary' : 'bg-white/5 border-white/5 text-muted-foreground'}`}>
                    {day}
                  </div>
                ))}
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-primary">85%</p>
                <p className="text-[10px] uppercase font-bold text-muted-foreground">Complete</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-headline font-semibold">Today's Protocol</h3>
            <Badge variant="secondary" className="bg-white/5 text-muted-foreground">
              {habits.filter(h => h.done).length} / {habits.length} Done
            </Badge>
          </div>

          <div className="space-y-3">
            {habits.map((habit) => (
              <Card 
                key={habit.id} 
                className={`glass-card border-none transition-all duration-300 ${habit.done ? 'opacity-60 grayscale-[0.5]' : ''}`}
                onClick={() => toggleHabit(habit.id)}
              >
                <CardContent className="p-4 flex items-center gap-4">
                  <Checkbox 
                    checked={habit.done} 
                    className="w-6 h-6 border-2 border-primary/50 rounded-lg data-[state=checked]:bg-primary"
                  />
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between items-center">
                      <h4 className={`font-medium ${habit.done ? 'line-through text-muted-foreground' : ''}`}>{habit.label}</h4>
                      <Badge variant="outline" className="text-[9px] uppercase font-bold py-0 h-4 border-white/10">{habit.category}</Badge>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1 text-[10px] text-orange-400 font-bold">
                        <Flame className="w-3 h-3" /> {habit.streak} DAY STREAK
                      </div>
                      <div className="flex items-center gap-1 text-[10px] text-accent font-bold">
                        <Trophy className="w-3 h-3" /> {habit.target}D GOAL
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Card className="border-accent/20 bg-accent/5">
          <CardContent className="p-4 flex items-center gap-3">
            <Calendar className="w-8 h-8 text-accent shrink-0" />
            <div className="space-y-0.5">
              <p className="text-sm font-bold text-accent">30-Day Milestone Ahead</p>
              <p className="text-xs text-muted-foreground">You are only 3 days away from unlocking the "Resilient Architect" achievement.</p>
            </div>
            <Button variant="ghost" size="icon" className="ml-auto text-accent">
              <ChevronRight className="w-5 h-5" />
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
