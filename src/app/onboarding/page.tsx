
"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { NeuralLogo } from '@/components/neural-logo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowRight, Loader2 } from 'lucide-react';

export default function OnboardingPage() {
  const [name, setName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Check if already onboarded
    const localName = localStorage.getItem('cortex_user_name');
    if (localName) {
      router.replace('/dashboard');
    }
  }, [router]);

  const handleContinue = () => {
    if (!name.trim()) return;
    setIsSubmitting(true);
    
    // Save locally
    localStorage.setItem('cortex_user_name', name.trim());
    
    // Smooth transition to dashboard
    setTimeout(() => {
      router.push('/dashboard');
    }, 800);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <div className="mb-12 flex flex-col items-center animate-in fade-in zoom-in-95 duration-700">
        <NeuralLogo className="w-16 h-16 mb-4" />
        <h1 className="text-4xl font-headline font-bold tracking-widest text-foreground">CORTEX</h1>
        <p className="text-xs font-medium tracking-[0.2em] text-accent uppercase opacity-80">Initialization</p>
      </div>

      <Card className="w-full max-w-sm glass-card border-none animate-in slide-in-from-bottom-4 fade-in duration-700 delay-200">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-xl">Identity Protocol</CardTitle>
          <CardDescription>How should Cortex address you in the neural core?</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Input 
              placeholder="Enter your name..." 
              className="h-12 bg-white/5 border-none focus-visible:ring-primary text-center text-lg font-medium"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleContinue()}
              autoFocus
            />
          </div>
          
          <Button 
            className="w-full h-12 shadow-lg shadow-primary/20 group transition-all"
            disabled={!name.trim() || isSubmitting}
            onClick={handleContinue}
          >
            {isSubmitting ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                Synchronize Mind
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </Button>

          <p className="text-[10px] text-center text-muted-foreground uppercase tracking-widest opacity-60">
            This identity is stored locally on this device
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
