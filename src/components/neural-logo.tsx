import React from 'react';

export function NeuralLogo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 100 100" 
      className={className} 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="50" cy="50" r="15" className="fill-primary" fillOpacity="0.8" />
      <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.2" />
      <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.1" />
      
      {/* Neural Nodes */}
      <circle cx="50" cy="20" r="4" className="fill-accent animate-pulse" />
      <circle cx="80" cy="50" r="4" className="fill-accent animate-pulse" style={{ animationDelay: '1s' }} />
      <circle cx="50" cy="80" r="4" className="fill-accent animate-pulse" style={{ animationDelay: '2s' }} />
      <circle cx="20" cy="50" r="4" className="fill-accent animate-pulse" style={{ animationDelay: '3s' }} />
      
      {/* Connections */}
      <path d="M50 20 L50 35" stroke="currentColor" strokeWidth="1" strokeOpacity="0.4" strokeDasharray="2 2" />
      <path d="M80 50 L65 50" stroke="currentColor" strokeWidth="1" strokeOpacity="0.4" strokeDasharray="2 2" />
      <path d="M50 80 L50 65" stroke="currentColor" strokeWidth="1" strokeOpacity="0.4" strokeDasharray="2 2" />
      <path d="M20 50 L35 50" stroke="currentColor" strokeWidth="1" strokeOpacity="0.4" strokeDasharray="2 2" />
    </svg>
  );
}