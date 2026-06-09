
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Brain, MessageSquare, BookOpen, BarChart3, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { icon: BarChart3, label: 'Growth', href: '/dashboard' },
  { icon: MessageSquare, label: 'Chat', href: '/chat' },
  { icon: BookOpen, label: 'Journal', href: '/journal' },
  { icon: Brain, label: 'Assess', href: '/assessments' },
  { icon: Settings, label: 'Profile', href: '/profile' },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass-card border-t border-white/5 md:hidden safe-area-bottom">
      <div className="flex items-center justify-around h-20 px-4 max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center space-y-1 w-16 transition-all duration-300",
                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <div className={cn(
                "p-2 rounded-xl transition-all duration-300",
                isActive && "bg-primary/10 shadow-[0_0_15px_rgba(120,98,255,0.2)]"
              )}>
                <Icon className={cn("w-6 h-6", isActive && "stroke-[2.5px]")} />
              </div>
              <span className="text-[10px] font-medium uppercase tracking-widest">{item.label}</span>
            </Link>
          );
        })}
      </div>
      {/* Safe area spacer for modern mobile browsers */}
      <div className="h-[env(safe-area-inset-bottom)] w-full" />
    </nav>
  );
}
