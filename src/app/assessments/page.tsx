"use client";

import { BottomNav } from '@/components/bottom-nav';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Brain, ShieldAlert, Activity, Heart, ChevronRight, CheckCircle2 } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

const assessments = [
  {
    title: 'Stress Resilience',
    description: 'Measure your ability to bounce back from challenging situations.',
    icon: ShieldAlert,
    status: 'Ready',
    lastTaken: '14 days ago',
    score: 72,
    color: 'hsl(var(--primary))'
  },
  {
    title: 'Emotional Intelligence (EQ)',
    description: 'Assess self-awareness, empathy, and social regulation.',
    icon: Brain,
    status: 'In Progress',
    lastTaken: 'Never',
    score: 45,
    color: 'hsl(var(--accent))'
  },
  {
    title: 'Anxiety Baseline',
    description: 'Standardized GAD-7 metrics for generalized emotional state.',
    icon: Activity,
    status: 'Completed',
    lastTaken: '2 days ago',
    score: 18,
    color: 'hsl(var(--destructive))'
  },
];

export default function AssessmentsPage() {
  return (
    <div className="min-h-screen bg-background p-6 space-y-8 pb-32">
      <header className="space-y-1 pt-2">
        <h1 className="text-3xl font-headline font-semibold">Wellness Hub</h1>
        <p className="text-muted-foreground text-sm">Data-driven self-awareness assessments.</p>
      </header>

      <div className="max-w-2xl mx-auto space-y-6">
        {/* Active Assessment Hero */}
        <Card className="bg-primary/20 border-primary/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Brain className="w-32 h-32" />
          </div>
          <CardHeader>
            <Badge className="w-fit bg-primary text-primary-foreground mb-2">FEATURED</Badge>
            <CardTitle className="text-2xl font-headline">Emotional Milestone</CardTitle>
            <CardDescription className="text-foreground/80 max-w-[80%]">
              You've completed 5 journals this week. Take the Periodic Insight Check to see how your patterns have evolved.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full md:w-auto shadow-xl shadow-primary/20 bg-primary hover:bg-primary/90">
              Start Check-in
            </Button>
          </CardContent>
        </Card>

        {/* All Assessments List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-headline font-semibold">Standard Assessments</h3>
            <Badge variant="outline" className="text-xs">3 Tests Available</Badge>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            {assessments.map((test, i) => (
              <Card key={i} className="glass-card border-none hover:border-white/10 transition-all group cursor-pointer">
                <CardContent className="p-6 flex flex-col md:flex-row gap-6">
                  <div className="bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <test.icon className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <div className="flex-1 space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <h4 className="font-headline font-bold text-lg">{test.title}</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">{test.description}</p>
                      </div>
                      {test.status === 'Completed' ? (
                        <CheckCircle2 className="w-5 h-5 text-accent" />
                      ) : (
                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                      )}
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-[10px] uppercase font-bold tracking-widest">
                        <span className="text-muted-foreground">Current Level</span>
                        <span style={{ color: test.color }}>{test.score}%</span>
                      </div>
                      <Progress 
                        value={test.score} 
                        className="h-1.5"
                        style={{ '--progress-foreground': test.color } as any}
                      />
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-[10px] text-muted-foreground">Last taken: {test.lastTaken}</span>
                      <Button variant="ghost" size="sm" className="h-8 text-xs font-bold text-primary px-0 hover:bg-transparent">
                        RETAKE ASSESSMENT
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}