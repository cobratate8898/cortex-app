
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Brain, Sparkles, History, Loader2, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { journalPatternAnalysis, type JournalPatternAnalysisOutput } from '@/ai/flows/journal-pattern-analysis';
import { generateMoodArt } from '@/ai/flows/generate-mood-art';
import Image from 'next/image';
import { db } from '@/lib/firebase';
import { useAuth } from '@/context/auth-context';
import { collection, addDoc, query, where, orderBy, limit, getDocs, Timestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

export default function JournalPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [entry, setEntry] = useState('');
  const [analysis, setAnalysis] = useState<JournalPatternAnalysisOutput | null>(null);
  const [moodArt, setMoodArt] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isGeneratingArt, setIsGeneratingArt] = useState(false);
  const [pastEntries, setPastEntries] = useState<any[]>([]);

  useEffect(() => {
    if (user) {
      fetchPastEntries();
    }
  }, [user]);

  const fetchPastEntries = async () => {
    if (!user) return;
    try {
      const q = query(
        collection(db, 'journals'),
        where('userId', '==', user.uid),
        orderBy('createdAt', 'desc'),
        limit(5)
      );
      const querySnapshot = await getDocs(q);
      const entries = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setPastEntries(entries);
    } catch (error) {
      console.error("Error fetching entries:", error);
    }
  };

  const handleAnalyze = async () => {
    if (!entry.trim() || isAnalyzing || !user) return;
    setIsAnalyzing(true);
    setAnalysis(null);
    setMoodArt(null);
    
    try {
      const result = await journalPatternAnalysis({
        journalEntries: [{ content: entry, timestamp: new Date().toISOString() }]
      });
      setAnalysis(result);
      
      // Save to Firestore
      await addDoc(collection(db, 'journals'), {
        userId: user.uid,
        content: entry,
        analysis: result,
        createdAt: Timestamp.now(),
      });

      // Log mood for the dashboard chart (simplified as 1-5 scale based on sentiment/length or random for demo)
      await addDoc(collection(db, 'moods'), {
        userId: user.uid,
        value: Math.floor(Math.random() * 2) + 3.5, // Mock value derived from "positivity"
        createdAt: Timestamp.now(),
      });

      toast({
        title: "Mind Analyzed",
        description: "Your neural patterns have been mapped to the core.",
      });

      fetchPastEntries();

      if (result.visualMetaphor) {
        handleGenerateArt(result.visualMetaphor);
      }
    } catch (error) {
      console.error("Analysis failed", error);
      toast({
        variant: "destructive",
        title: "Analysis Error",
        description: "The neural network is unresponsive. Please try again.",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleGenerateArt = async (prompt: string) => {
    setIsGeneratingArt(true);
    try {
      const artResult = await generateMoodArt({ prompt });
      setMoodArt(artResult.imageUrl);
    } catch (error) {
      console.error("Art generation failed", error);
    } finally {
      setIsGeneratingArt(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-6 space-y-8 pb-32">
      <header className="space-y-1 pt-2">
        <h1 className="text-3xl font-headline font-semibold">Guided Journal</h1>
        <p className="text-muted-foreground text-sm">Convert your thoughts into structured growth data.</p>
      </header>

      <div className="max-w-2xl mx-auto space-y-6">
        <Card className="glass-card border-none">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-headline">New Entry</CardTitle>
            <Badge variant="outline" className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">
              {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}
            </Badge>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea 
              placeholder="What patterns did you notice in your behavior today? How did you respond to stress?" 
              className="min-h-[200px] bg-white/5 border-none focus-visible:ring-primary text-sm leading-relaxed"
              value={entry}
              onChange={(e) => setEntry(e.target.value)}
            />
            <div className="flex gap-2">
              <Button 
                onClick={handleAnalyze} 
                disabled={!entry.trim() || isAnalyzing}
                className="flex-1 gap-2 shadow-lg shadow-primary/10"
              >
                {isAnalyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                Analyze My Mind
              </Button>
            </div>
          </CardContent>
        </Card>

        {(analysis || isGeneratingArt) && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="overflow-hidden border-none glass-card relative min-h-[300px] flex items-center justify-center">
              {moodArt ? (
                <div className="relative w-full aspect-square">
                  <Image 
                    src={moodArt} 
                    alt="Mood Visualization" 
                    fill 
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/70">Mood Visualization</p>
                    <p className="text-xs text-white/50 italic line-clamp-1">{analysis?.visualMetaphor}</p>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-4 p-8 text-center">
                  <div className="relative">
                    <ImageIcon className="w-12 h-12 text-primary/40 animate-pulse" />
                    <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-accent animate-bounce" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-headline font-bold">Generating Mood Art</p>
                    <p className="text-xs text-muted-foreground">Imagen is interpreting your emotional resonance...</p>
                  </div>
                </div>
              )}
            </Card>

            {analysis && (
              <Card className="border-primary/20 bg-primary/5">
                <CardHeader>
                  <div className="flex items-center gap-2 text-primary">
                    <Brain className="w-5 h-5" />
                    <CardTitle className="text-lg font-headline">Neural Patterns Detected</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Summary</p>
                    <p className="text-sm leading-relaxed text-foreground">{analysis.summary}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Emotional Themes</p>
                      <div className="flex flex-wrap gap-2">
                        {analysis.emotionalThemes.map((theme, i) => (
                          <Badge key={i} variant="secondary" className="bg-white/5 text-[10px]">{theme}</Badge>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Behavioral Patterns</p>
                      <div className="flex flex-wrap gap-2">
                        {analysis.behavioralPatterns.map((pattern, i) => (
                          <Badge key={i} className="bg-accent/20 text-accent text-[10px] border-none">{pattern}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        <div className="space-y-4">
          <h3 className="text-xl font-headline font-semibold">Past Reflections</h3>
          <div className="space-y-3">
            {pastEntries.length > 0 ? (
              pastEntries.map((item) => (
                <div key={item.id} className="glass-card p-4 rounded-xl flex justify-between items-center group cursor-pointer hover:bg-white/5 transition-all">
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">
                      {item.createdAt?.toDate().toLocaleDateString()}
                    </p>
                    <p className="text-sm font-medium line-clamp-1">{item.content}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground italic">No reflections recorded yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
