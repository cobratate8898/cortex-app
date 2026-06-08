"use client";

import { useState, useRef, useEffect } from 'react';
import { NeuralLogo } from '@/components/neural-logo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Send, ArrowLeft, MoreHorizontal, Sparkles, AlertCircle } from 'lucide-react';
import { aiCompanionInsight } from '@/ai/flows/ai-companion-insight';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';

type Message = {
  role: 'user' | 'ai';
  content: string;
};

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', content: "Hello, I'm Cortex. I'm here to provide supportive psychological insights and help you reflect. What's on your mind today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (scrollRef.current) {
      const scrollContainer = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    const currentHistory = [...messages];
    
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const result = await aiCompanionInsight({ 
        question: userMessage,
        history: currentHistory 
      });
      
      setMessages(prev => [...prev, { role: 'ai', content: result.insight }]);
    } catch (error) {
      console.error("Chat error:", error);
      toast({
        variant: "destructive",
        title: "Connection Issue",
        description: "Cortex is having trouble reaching the neural core. Please try again.",
      });
      // Optionally remove the user's last message or leave it for retry
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background text-foreground overflow-hidden">
      {/* Sticky Header */}
      <header className="p-4 glass-card border-b border-white/5 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <Link href="/">
            <Button variant="ghost" size="icon" className="md:hidden">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <div className="relative">
              <NeuralLogo className="w-8 h-8" />
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-background rounded-full" />
            </div>
            <div>
              <h2 className="font-headline font-bold text-sm tracking-tight">Cortex AI</h2>
              <p className="text-[10px] text-accent font-bold uppercase tracking-widest">Neural Companion</p>
            </div>
          </div>
        </div>
        <Button variant="ghost" size="icon">
          <MoreHorizontal className="w-5 h-5" />
        </Button>
      </header>

      {/* Chat Area */}
      <ScrollArea className="flex-1 p-4 md:p-6" ref={scrollRef}>
        <div className="max-w-2xl mx-auto space-y-6 pb-20">
          {messages.map((msg, i) => (
            <div key={i} className={cn(
              "flex gap-3 max-w-[85%] animate-in fade-in slide-in-from-bottom-2 duration-300",
              msg.role === 'user' ? "ml-auto flex-row-reverse" : "mr-auto"
            )}>
              <Avatar className={cn(
                "w-8 h-8 shrink-0",
                msg.role === 'ai' ? "border border-primary/20" : "bg-primary"
              )}>
                {msg.role === 'ai' ? (
                  <div className="bg-primary/20 w-full h-full flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-primary" />
                  </div>
                ) : (
                  <AvatarFallback className="text-[10px] font-bold">ME</AvatarFallback>
                )}
              </Avatar>
              <div className={cn(
                "p-4 rounded-2xl text-sm leading-relaxed shadow-sm",
                msg.role === 'ai' 
                  ? "glass-card rounded-tl-none text-foreground border-white/5" 
                  : "bg-primary text-primary-foreground rounded-tr-none shadow-lg shadow-primary/20"
              )}>
                {msg.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-3 max-w-[85%] mr-auto">
              <Avatar className="w-8 h-8 border border-primary/20 shrink-0">
                <div className="bg-primary/20 w-full h-full flex items-center justify-center animate-pulse">
                  <Sparkles className="w-4 h-4 text-primary" />
                </div>
              </Avatar>
              <div className="p-4 glass-card rounded-2xl rounded-tl-none flex items-center gap-1.5 border-white/5">
                <div className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                <div className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                <div className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input Area */}
      <footer className="p-4 glass-card border-t border-white/5 bg-background/50 safe-area-bottom shrink-0">
        <div className="max-w-2xl mx-auto flex items-center gap-2">
          <Input 
            placeholder="Type your thoughts..." 
            className="flex-1 bg-white/5 border-none focus-visible:ring-primary h-12 rounded-2xl px-4"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            disabled={isLoading}
          />
          <Button 
            size="icon" 
            className="h-12 w-12 rounded-2xl shadow-lg shadow-primary/20 transition-transform active:scale-95"
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </footer>
    </div>
  );
}
