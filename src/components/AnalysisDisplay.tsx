import React from 'react';
import Markdown from 'react-markdown';
import { Brain, AlertCircle, Heart, Puzzle, Lightbulb, CheckSquare, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

interface AnalysisDisplayProps {
  content: string;
  className?: string;
}

const SECTION_MAP: Record<string, { icon: React.ReactNode; color: string }> = {
  "Thought Summary": { icon: <Brain className="w-5 h-5" />, color: "text-blue-600 bg-blue-50" },
  "Cognitive Biases Detected": { icon: <AlertCircle className="w-5 h-5" />, color: "text-amber-600 bg-amber-50" },
  "Emotional Influence Analysis": { icon: <Heart className="w-5 h-5" />, color: "text-rose-600 bg-rose-50" },
  "Logical Gaps": { icon: <Puzzle className="w-5 h-5" />, color: "text-purple-600 bg-purple-50" },
  "Better Way to Think About This": { icon: <Lightbulb className="w-5 h-5" />, color: "text-emerald-600 bg-emerald-50" },
  "Actionable Advice": { icon: <CheckSquare className="w-5 h-5" />, color: "text-indigo-600 bg-indigo-50" },
};

export function AnalysisDisplay({ content, className }: AnalysisDisplayProps) {
  // More robust split: looking for "1. ", "2. ", etc., optionally preceded by newlines or markdown headers
  const sections = content.split(/\n(?=(?:\d+\.|\*?\*?\d+\.))/);
  
  const parsedSections = sections.map((section) => {
    // Regex matches: "1. Title: Body" or "1. **Title**: Body" or "1. Title\nBody"
    // Handles many common Gemini output variations
    const match = section.match(/(?:\d+\.\s+)(?:\*\*|#+)?\s*(.*?)\s*(?:\*\*)?[:\-]?\s*([\s\S]*)/);
    
    if (match) {
      return {
        title: match[1].replace(/[:\*#]/g, '').trim(),
        body: match[2].trim()
      };
    }
    return null;
  }).filter(Boolean) as { title: string; body: string }[];

  // If we couldn't parse structured sections, fall back to rendering the whole thing
  if (parsedSections.length === 0) {
    return (
      <div className={cn("glass-morphism p-8 rounded-[32px] animate-in fade-in", className)}>
        <div className="markdown-body prose prose-slate max-w-none">
          <Markdown>{content}</Markdown>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700", className)}>
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 bg-slate-900 rounded-lg text-white">
          <Sparkles className="w-6 h-6" />
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Cognitive Analysis Report</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-20">
        {parsedSections.map((section, idx) => {
          const config = SECTION_MAP[section.title] || { icon: <Brain className="w-5 h-5" />, color: "text-slate-600 bg-slate-50" };

          return (
            <div 
              key={idx} 
              className={cn(
                "group glass-morphism p-6 rounded-2xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-1",
                idx === 0 || idx === parsedSections.length - 1 ? "md:col-span-2" : ""
              )}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={cn("p-2 rounded-xl", config.color)}>
                  {config.icon}
                </div>
                <h3 className="font-bold text-slate-800 tracking-tight">
                  {section.title}
                </h3>
              </div>
              <div className="markdown-body prose prose-slate max-w-none">
                <Markdown>{section.body}</Markdown>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
