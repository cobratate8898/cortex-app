
"use client";

import { useEffect, useState } from 'react';
import { NeuralLogo } from '@/components/neural-logo';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Brain, Flame, Target, Star, ChevronRight, TrendingUp, Loader2 } from "lucide-react";
import Link from 'next/link';
import { SplashScreen } from '@/components/splash-screen';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/auth-context';
import { db } from '@/lib/firebase';
import { collection, query, where, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
  const [mounted, setMounted] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [moodData, setMoodData] = useState<any[]>([]);
  const [habitStats, setHabitStats] = useState({ done: 0, total: 4 });
  const [displayName, setDisplayName] = useState<string>('');
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
    
    // Check for local name onboarding
    const localName = localStorage.getItem('cortex_user_name');
    if (!localName) {
      router.push('/onboarding');
    } else {
      setDisplayName(localName);
    }
  }, [router]);

  useEffect(() => {
    // We only attempt to sync if a user is logged in, 
    // but the app remains usable if auth is removed/skipped.
    if (!user) {
      // Mock data for display when not signed in
      setMoodData([
        { day: 'Mon', value: 3 },
        { day: 'Tue', value: 3.5 },
        { day: 'Wed', value: 3.2 },
        { day: 'Thu', value: 4.1 },
        { day: 'Fri', value: 3.8 },
      ]);
      return;
    }

    const moodQuery = query(
      collection(db, 'moods'),
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc'),
      limit(7)
    );

    const unsubscribeMoods = onSnapshot(moodQuery, (snapshot) => {
      const data = snapshot.docs.map(doc => {
        const d = doc.data();
        return {
          day: d.createdAt.toDate().toLocaleDateString(undefined, { weekday: 'short' }),
          value: d.value
        };
      }).reverse();
      
      if (data.length > 0) setMoodData(data);
    });

    const habitsQuery = query(collection(db, 'user_habits'), where('userId', '==', user.uid));
    const today = new Date().toISOString().split('T')[0];
    
    const unsubscribeHabits = onSnapshot(habitsQuery, (snapshot) => {
      const doneCount = snapshot.docs.filter(doc => doc.data().lastDone === today).length;
      setHabitStats({ done: doneCount, total: Math.max(snapshot.docs.length, 4) });
    });

    return () => {
      unsubscribeMoods();
      unsubscribeHabits();
    };
  }, [user]);

  if (!mounted) return null;

  return (
    <>
      <SplashScreen onComplete={() => setShowSplash(false)} />
      
      <div className={cn(
        "min-h-screen bg-background p-6 transition-all duration-1000 pb-32",
        showSplash ? "blur-sm scale-95 opacity-0" : "blur-0 scale-100 opacity-100"
      )}>
        <header className="flex items-center justify-between mb-8 pt-2">
          <div className="flex items-center gap-3">
            <NeuralLogo className="w-10 h-10" />
            <h1 className="text-2xl font-headline font-bold tracking-tighter">CORTEX</h1>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 gap-1 px-3 py-1">
              <Flame className="w-3.5 h-3.5 fill-primary" /> Active Journey
            </Badge>
          </div>
        </header>

        <div className="space-y-6 max-w-2xl mx-auto">
          <div className="space-y-1">
            <h2 className="text-3xl font-headline font-semibold">
              {displayName ? `Evening, ${displayName}` : 'Welcome'}
            </h2>
            <p className="text-muted-foreground text-sm">Your neural connectivity is peaking today.</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Card className="glass-card border-none neural-glow">
              <CardContent className="p-4 flex flex-col gap-2">
                <div className="bg-primary/20 w-8 h-8 rounded-lg flex items-center justify-center">
                  <Brain className="w-4 h-4 text-primary" />
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Growth Level</p>
                  <p className="text-2xl font-headline font-bold">Lvl 24</p>
                </div>
                <Progress value={65} className="h-1" />
              </CardContent>
            </Card>
            <Card className="glass-card border-none">
              <CardContent className="p-4 flex flex-col gap-2">
                <div className="bg-accent/20 w-8 h-8 rounded-lg flex items-center justify-center">
                  <Star className="w-4 h-4 text-accent" />
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Wellness Score</p>
                  <p className="text-2xl font-headline font-bold">88%</p>
                </div>
                <div className="flex items-center text-[10px] text-accent font-bold">
                  <TrendingUp className="w-3 h-3 mr-1" /> +2.4% from last week
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="glass-card border-none overflow-hidden">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-headline">Emotional Resonance</CardTitle>
                  <CardDescription className="text-xs">Your mood fluctuations over the last entries</CardDescription>
                </div>
                <Button variant="ghost" size="icon" className="text-muted-foreground">
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="h-[200px] p-0 -mb-2">
              {moodData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={moodData}>
                    <defs>
                      <linearGradient id="colorMood" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis 
                      dataKey="day" 
                      hide
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(11, 10, 18, 0.9)', 
                        borderRadius: '12px', 
                        border: '1px solid rgba(255,255,255,0.1)',
                        fontSize: '12px'
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="value" 
                      stroke="hsl(var(--primary))" 
                      strokeWidth={3}
                      fillOpacity={1} 
                      fill="url(#colorMood)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-muted-foreground text-xs italic">
                  Not enough data to map resonance.
                </div>
              )}
            </CardContent>
          </Card>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-headline font-semibold">Daily Habits</h3>
              <Link href="/habits">
                <Button variant="link" size="sm" className="text-accent text-xs p-0 h-auto">View All</Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {[
                { label: 'Neural Protocols', progress: (habitStats.done / habitStats.total) * 100, icon: Target },
              ].map((habit, i) => (
                <Card key={i} className="glass-card border-none hover:bg-white/5 transition-colors cursor-pointer">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center">
                      <habit.icon className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{habit.label}</span>
                        <span className="text-xs text-muted-foreground">{Math.round(habit.progress)}%</span>
                      </div>
                      <Progress value={habit.progress} className="h-1.5" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
