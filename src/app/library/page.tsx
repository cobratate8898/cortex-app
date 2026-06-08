"use client";

import { BottomNav } from '@/components/bottom-nav';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Brain, Lightbulb, Zap, BookOpen, Quote, Bookmark } from 'lucide-react';

const factCards = [
  {
    category: 'Neuroscience',
    title: 'The Default Mode Network',
    content: 'When you are not focused on the outside world, your brain is busy with the "Default Mode Network"—linked to self-reflection and social cognition.',
    icon: Brain,
    color: 'text-primary'
  },
  {
    category: 'Daily Habit',
    title: 'The 2-Minute Rule',
    content: 'If a task takes less than two minutes, do it immediately. This prevents mental clutter and "Zeigarnik Effect" anxiety.',
    icon: Zap,
    color: 'text-accent'
  },
  {
    category: 'Cognitive Bias',
    title: 'Spotlight Effect',
    content: 'We tend to overestimate how much others notice our appearance or behavior. In reality, most people are focused on themselves.',
    icon: Lightbulb,
    color: 'text-yellow-400'
  }
];

export default function LibraryPage() {
  return (
    <div className="min-h-screen bg-background p-6 space-y-8 pb-32">
      <header className="space-y-1 pt-2">
        <h1 className="text-3xl font-headline font-semibold">Knowledge Core</h1>
        <p className="text-muted-foreground text-sm">Daily psychology micro-bytes and growth theories.</p>
      </header>

      <div className="max-w-2xl mx-auto space-y-8">
        <Tabs defaultValue="daily" className="w-full">
          <TabsList className="w-full glass-card h-12">
            <TabsTrigger value="daily" className="flex-1 rounded-lg">Daily Micro</TabsTrigger>
            <TabsTrigger value="guides" className="flex-1 rounded-lg">Deep Guides</TabsTrigger>
            <TabsTrigger value="saved" className="flex-1 rounded-lg">Archived</TabsTrigger>
          </TabsList>

          <TabsContent value="daily" className="mt-8 space-y-6">
            {factCards.map((fact, i) => (
              <Card key={i} className="glass-card border-none relative group overflow-hidden">
                <div className="absolute top-0 right-0 p-4">
                  <Bookmark className="w-5 h-5 text-muted-foreground/30 hover:text-primary transition-colors cursor-pointer" />
                </div>
                <CardContent className="p-8 flex flex-col items-center text-center space-y-4">
                  <div className={`p-4 rounded-2xl bg-white/5 ${fact.color}`}>
                    <fact.icon className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <Badge variant="outline" className="text-[10px] tracking-widest uppercase border-primary/20 text-primary">
                      {fact.category}
                    </Badge>
                    <h2 className="text-2xl font-headline font-bold">{fact.title}</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      {fact.content}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="guides" className="mt-8">
            <div className="grid grid-cols-1 gap-4">
              {[
                { title: 'Mastering Emotional Regulation', length: '12 min', category: 'Behavior' },
                { title: 'The Science of Flow States', length: '8 min', category: 'Productivity' },
                { title: 'Attachment Theory 101', length: '15 min', category: 'Relationships' },
              ].map((guide, i) => (
                <Card key={i} className="glass-card border-none hover:bg-white/5 transition-all cursor-pointer">
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                        <BookOpen className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-bold">{guide.title}</h4>
                        <p className="text-xs text-muted-foreground">{guide.category} • {guide.length} read</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <BottomNav />
    </div>
  );
}