import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, RefreshCcw, BookOpen, Quote, ShieldCheck, Loader2, BrainCircuit, AlertCircle } from 'lucide-react';
import { analyzeThought } from './services/analysis';
import { AnalysisDisplay } from './components/AnalysisDisplay';
import { cn } from './lib/utils';

const EXAMPLES = [
  "I shouldn't invest in that new startup because my friend had a bad experience with a similar company last year.",
  "I'm feeling really anxious about the presentation. Everyone is probably going to notice if I bumble my words, and that would be a total disaster for my career.",
  "I've already spent $2000 on this old car's repairs, so I might as well spend another $500 to fix the AC. It doesn't make sense to stop now after putting in so much."
];

export default function App() {
  const [input, setInput] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleAnalyze = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isAnalyzing) return;

    setIsAnalyzing(true);
    setError(null);
    setAnalysis(null);

    try {
      const result = await analyzeThought(input);
      setAnalysis(result);
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setInput('');
    setAnalysis(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const loadExample = (ex: string) => {
    setInput(ex);
  };

  return (
    <div className="min-h-screen neo-grid selection:bg-rose-500/30 selection:text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-morphism border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white shadow-lg">
              <BrainCircuit className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-xl tracking-tight text-slate-900">MindMirror</h1>
              <p className="text-[10px] uppercase font-mono tracking-widest text-slate-500 font-bold">Decision Intelligence</p>
            </div>
          </div>
          
          <div className="hidden sm:flex items-center gap-6">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <ShieldCheck className="w-4 h-4" />
              <span>Objective Analysis</span>
            </div>
            <button 
              onClick={handleReset}
              className="p-2 text-slate-400 hover:text-slate-900 transition-colors"
              title="Reset Analysis"
            >
              <RefreshCcw className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Input */}
          <div className="lg:col-span-12 xl:col-span-5 space-y-8">
            <section>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight leading-[1.1]">
                Peer into your own <br/>
                <span className="text-brand-highlight italic font-serif bg-brand-highlight/10 px-2 rounded-lg">reasoning.</span>
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-md">
                MindMirror uses objective intelligence to map the landscape of your thoughts, surfacing hidden biases and logical gaps.
              </p>
            </section>

            <form onSubmit={handleAnalyze} className="space-y-4">
              <div className="relative group">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Record your thought, decision process, or a difficult situation here..."
                  className="w-full h-80 p-8 bg-white border-2 border-slate-200 rounded-[32px] resize-none focus:outline-none focus:border-slate-900 transition-all duration-300 shadow-sm group-hover:shadow-md text-lg leading-relaxed no-scrollbar"
                />
                <AnimatePresence>
                  {!input && (
                    <div className="absolute bottom-8 left-8 right-8 flex flex-wrap gap-2 pointer-events-none">
                      {EXAMPLES.map((ex, i) => (
                        <button 
                          key={i}
                          type="button"
                          onClick={() => loadExample(ex)}
                          className="pointer-events-auto px-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-xs font-medium text-slate-500 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all shadow-sm"
                        >
                          Example {i + 1}
                        </button>
                      ))}
                    </div>
                  )}
                </AnimatePresence>
              </div>

              <button
                type="submit"
                disabled={!input.trim() || isAnalyzing}
                className={cn(
                  "w-full h-16 rounded-2xl flex items-center justify-center gap-3 font-bold text-lg transition-all duration-300 shadow-lg",
                  input.trim() && !isAnalyzing 
                    ? "bg-slate-900 text-white hover:bg-slate-800 hover:translate-y-[-2px] hover:shadow-xl active:translate-y-[1px]" 
                    : "bg-slate-100 text-slate-400 cursor-not-allowed"
                )}
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Analyzing Neural Patterns...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Initiate Mirroring</span>
                  </>
                )}
              </button>
            </form>

            <div className="pt-6 border-t border-slate-200">
              <div className="flex items-start gap-4 p-5 bg-white rounded-3xl border border-slate-200 shadow-sm transition-hover hover:shadow-md duration-300">
                <div className="p-2.5 bg-slate-900 rounded-xl text-white">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 mb-1">Mirror Protocol Alpha</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Analyzing logic structures through a non-judgmental, objective lens. Your cognitive patterns are mapped in real-time.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Results */}
          <div className="lg:col-span-12 xl:col-span-7" ref={resultsRef}>
            {!analysis && !isAnalyzing && (
              <div className="h-full min-h-[500px] flex flex-col items-center justify-center p-12 bg-slate-100/40 rounded-[48px] border-2 border-dashed border-slate-200">
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-inner mb-8">
                  <Quote className="w-10 h-10 text-slate-200" />
                </div>
                <h3 className="text-2xl font-bold text-slate-400 text-center mb-3">Awaiting input stream</h3>
                <p className="text-slate-400 text-center max-w-sm leading-relaxed">
                  Record your thought or decision on the left to activate the MindMirror analysis engine.
                </p>
              </div>
            )}

            {isAnalyzing && (
              <div className="h-full min-h-[550px] flex flex-col items-center justify-center space-y-10 py-20">
                <div className="relative">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="w-48 h-48 border-2 border-slate-200 border-t-slate-900 rounded-full"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 bg-slate-900/[0.02] rounded-full flex items-center justify-center animate-pulse">
                      <BrainCircuit className="w-16 h-16 text-slate-900" />
                    </div>
                  </div>
                </div>
                <div className="text-center space-y-4">
                  <h3 className="text-2xl font-bold text-slate-900 tracking-tight italic font-serif">Deep Logic Mapping</h3>
                  <div className="flex justify-center gap-1.5">
                    {[0, 1, 2, 3].map((i) => (
                      <motion.div
                        key={i}
                        animate={{ 
                          scale: [1, 1.5, 1],
                          opacity: [0.2, 1, 0.2]
                        }}
                        transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
                        className="w-2 h-2 bg-slate-900 rounded-full"
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 bg-rose-50 border border-rose-100 rounded-[32px] text-rose-600 flex flex-col items-center gap-4 text-center"
              >
                <div className="p-3 bg-rose-100 rounded-2xl">
                  <AlertCircle className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-lg">Analysis Interrupted</h4>
                  <p className="text-sm opacity-80">{error}</p>
                </div>
                <button 
                  onClick={() => setIsAnalyzing(false)}
                  className="mt-2 px-6 py-2 bg-rose-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-rose-200 hover:bg-rose-700 transition-all"
                >
                  Return to Input
                </button>
              </motion.div>
            )}

            {analysis && (
              <AnalysisDisplay content={analysis} />
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-24 border-t border-slate-200 bg-white/50">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-white">
                <BrainCircuit className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900">MindMirror</h4>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed max-w-sm">
              An experiment in human-AI cognitive collaboration. Designed to enhance clarity, mitigate bias, and provide a neutral reflection of internal logic.
            </p>
          </div>
          
          <div className="flex flex-col md:items-end space-y-4">
            <div className="flex gap-3 text-[10px] font-bold font-mono text-slate-400 bg-slate-100 px-4 py-2 rounded-full">
              <span>SECURE_ENCLAVE</span>
              <span className="text-slate-200">|</span>
              <span>EPHEMERAL_LOGIC</span>
              <span className="text-slate-200">|</span>
              <span>OBJECTIVE_MIRROR</span>
            </div>
            <p className="text-xs text-slate-400">© 2026 MindMirror Decision Intelligence</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
