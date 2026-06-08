
"use client";

import React, { useEffect, useState } from 'react';
import { NeuralLogo } from './neural-logo';
import { cn } from '@/lib/utils';

export function SplashScreen({ onComplete }: { onComplete?: () => void }) {
  const [isVisible, setIsVisible] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsFadingOut(true);
      setTimeout(() => {
        setIsVisible(false);
        if (onComplete) onComplete();
      }, 800); // Duration of fade out
    }, 2500); // How long the splash stays visible

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!isVisible) return null;

  return (
    <div 
      className={cn(
        "fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center transition-opacity duration-700 ease-in-out",
        isFadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      )}
    >
      <div className="flex flex-col items-center animate-in fade-in zoom-in-95 duration-1000 ease-out">
        <div className="relative mb-6">
          <NeuralLogo className="w-20 h-20" />
          <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full -z-10 animate-pulse-slow" />
        </div>
        
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-headline font-bold tracking-widest text-foreground">
            CORTEX
          </h1>
          <p className="text-sm font-medium tracking-[0.2em] text-accent uppercase opacity-80">
            AI Psychology Companion
          </p>
        </div>
      </div>

      <footer className="absolute bottom-12 flex flex-col items-center gap-1 animate-in slide-in-from-bottom-4 fade-in duration-1000 delay-500">
        <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground/60 font-medium">
          Inspired by Vanshika
        </p>
        <div className="h-px w-8 bg-border/40 my-1" />
        <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground/80 font-bold">
          Created by Kartik Tomar
        </p>
      </footer>
    </div>
  );
}
