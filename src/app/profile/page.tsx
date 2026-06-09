
"use client";

import { useEffect, useState } from 'react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Trophy, Flame, Target, Settings, LogOut, Award } from 'lucide-react';
import { useAuth } from '@/context/auth-context';

export default function ProfilePage() {
  const { logout } = useAuth();
  const [name, setName] = useState<string>('Neural Architect');

  useEffect(() => {
    const savedName = localStorage.getItem('cortex_user_name');
    if (savedName) setName(savedName);
  }, []);

  return (
    <div className="min-h-screen bg-background p-6 space-y-8">
      <header className="flex items-center justify-between pt-2">
        <h1 className="text-3xl font-headline font-semibold">Neural Core</h1>
        <Button variant="ghost" size="icon" className="glass-card">
          <Settings className="w-5 h-5" />
        </Button>
      </header>

      <div className="max-w-2xl mx-auto space-y-8">
        {/* Profile Info */}
        <div className="flex flex-col items-center space-y-4">
          <div className="relative">
            <Avatar className="w-24 h-24 border-2 border-primary ring-4 ring-primary/10">
              <AvatarFallback className="bg-primary/20 text-primary text-xl font-bold">
                {name.split(' ').map(n => n[0]).join('') || 'NA'}
              </AvatarFallback>
            </Avatar>
            <div className="absolute -bottom-1 -right-1 bg-accent text-accent-foreground px-2 py-0.5 rounded-full text-[10px] font-bold shadow-lg">
              LVL 24
            </div>
          </div>
          <div className="text-center">
            <h2 className="text-2xl font-headline font-bold">{name}</h2>
            <p className="text-xs text-muted-foreground uppercase tracking-widest">Local Identity Mode</p>
          </div>
          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <span className="text-xl font-bold">128</span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Insights</span>
            </div>
            <div className="w-px h-8 bg-white/10 self-center" />
            <div className="flex flex-col items-center">
              <span className="text-xl font-bold">42</span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Journals</span>
            </div>
            <div className="w-px h-8 bg-white/10 self-center" />
            <div className="flex flex-col items-center">
              <span className="text-xl font-bold">7</span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Streak</span>
            </div>
          </div>
        </div>

        {/* Level Progress */}
        <Card className="glass-card border-none">
          <CardContent className="p-6 space-y-4">
            <div className="flex justify-between items-center text-sm font-medium">
              <span>Progress to Level 25</span>
              <span className="text-primary">850 / 1000 XP</span>
            </div>
            <Progress value={85} className="h-2" />
            <p className="text-[10px] text-center text-muted-foreground italic">
              "You are becoming more aware of your subconscious triggers."
            </p>
          </CardContent>
        </Card>

        {/* Achievements */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-headline font-semibold">Neural Achievements</h3>
            <Button variant="link" size="sm" className="text-accent text-xs">View All</Button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Deep Reflector', icon: Trophy, level: 'Gold', desc: '50 Journals' },
              { label: 'Habit Master', icon: Flame, level: 'Silver', desc: '30 Day Streak' },
              { label: 'Emotion Sage', icon: Award, level: 'Bronze', desc: '10 Assessments' },
              { label: 'Zen Mind', icon: Target, level: 'Silver', desc: '100 Meditations' },
            ].map((ach, i) => (
              <Card key={i} className="glass-card border-none text-center p-4 group hover:bg-white/5 transition-all">
                <div className="bg-white/5 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                  <ach.icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="text-sm font-bold">{ach.label}</h4>
                <p className="text-[10px] text-muted-foreground">{ach.desc}</p>
              </Card>
            ))}
          </div>
        </div>

        <Button 
          variant="outline" 
          className="w-full border-white/5 bg-white/5 text-muted-foreground hover:bg-white/10"
          onClick={logout}
        >
          <LogOut className="w-4 h-4 mr-2" /> Reset Local Identity
        </Button>
      </div>
    </div>
  );
}
