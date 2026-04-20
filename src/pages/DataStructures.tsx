import { useState } from 'react';
import { dsaData, Pattern, Question } from '../data/dsaData';
import { useProgress } from '../contexts/ProgressContext';
import { CheckCircle2, Circle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

export default function DataStructures() {
  const { progress, difficulties, toggleItem, updateDifficulty } = useProgress();
  const [expandedPattern, setExpandedPattern] = useState<string | null>(dsaData[0].id);

  const handleToggle = (q: Question, patternName: string) => {
    toggleItem(q.id, 'DSA', q.title, patternName);
  };

  return (
    <div className="space-y-6 pb-20 md:pb-0 font-sans h-full flex flex-col relative z-10">
      <header>
        <h1 className="text-3xl font-extrabold tracking-tight text-white">Data Structures & Algorithms</h1>
        <p className="text-slate-400 mt-1">Master common patterns for technical interviews.</p>
      </header>

      <div className="space-y-6 flex-1">
        {dsaData.map((pattern) => {
          const completedCount = pattern.questions.filter(q => progress[q.id]).length;
          const totalCount = pattern.questions.length;
          const isExpanded = expandedPattern === pattern.id;

          return (
            <div key={pattern.id} className="bg-slate-900/40 backdrop-blur-md rounded-2xl shadow-sm border border-slate-800 overflow-hidden flex flex-col">
              <button 
                onClick={() => setExpandedPattern(isExpanded ? null : pattern.id)}
                className="w-full p-4 border-b border-slate-800 bg-slate-900/80 flex items-center justify-between hover:bg-slate-800 transition-colors text-left"
              >
                <div>
                  <h2 className="font-bold text-sm uppercase tracking-wide text-slate-200">{pattern.name}</h2>
                </div>
                <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full font-bold">
                  {completedCount}/{totalCount} Completed
                </span>
              </button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <ul className="p-4 space-y-2 max-h-[500px] overflow-y-auto">
                      {pattern.questions.map((q) => {
                        const isDone = !!progress[q.id];
                        const diffObj = difficulties?.[q.id];
                        const displayDiff = (diffObj || q.difficulty || 'uncategorized').toLowerCase();
                        
                        return (
                          <li key={q.id}>
                            <label className={cn(
                              "flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors border",
                              isDone ? "bg-slate-800/60 border-slate-700/50" : "hover:bg-slate-800/40 border-transparent hover:border-slate-700/50"
                            )}>
                              <button 
                                onClick={(e) => { e.preventDefault(); handleToggle(q, pattern.name); }}
                                className={cn(
                                  "flex-shrink-0 transition-colors w-4 h-4 rounded border flex items-center justify-center", 
                                  isDone ? "bg-indigo-500 border-indigo-500 text-white" : "border-slate-600 bg-slate-900/50 text-transparent"
                                )}
                              >
                                {isDone && <CheckCircle2 size={12} strokeWidth={3} />}
                              </button>
                              <div className="flex-1 flex flex-wrap items-center justify-between gap-4">
                                <div className="flex items-center gap-2">
                                  <span className={cn("text-sm transition-colors", isDone ? "text-slate-500 line-through" : "text-slate-200 font-medium")}>
                                    {q.title}
                                  </span>
                                  <div className="relative group/diff inline-flex px-1.5 py-0.5 rounded border transition-colors cursor-pointer"
                                       onClick={(e) => e.preventDefault()}
                                  >
                                    <select 
                                      className={cn(
                                        "text-[10px] uppercase tracking-wider font-bold appearance-none bg-transparent outline-none cursor-pointer w-full h-full relative z-10 pr-4",
                                        displayDiff === 'easy' && "text-emerald-400",
                                        displayDiff === 'medium' && "text-amber-400",
                                        displayDiff === 'hard' && "text-red-400",
                                        displayDiff === 'uncategorized' && "text-slate-400"
                                      )}
                                      value={displayDiff}
                                      onChange={(e) => updateDifficulty(q.id, e.target.value)}
                                      onClick={(e) => e.stopPropagation()}
                                    >
                                      <option className="bg-slate-900 text-emerald-400" value="easy">EASY</option>
                                      <option className="bg-slate-900 text-amber-400" value="medium">MEDIUM</option>
                                      <option className="bg-slate-900 text-red-400" value="hard">HARD</option>
                                      <option className="bg-slate-900 text-slate-400" value="uncategorized">UNCATEGORIZED</option>
                                    </select>
                                    <div className="absolute inset-0 rounded pointer-events-none transition-colors border"
                                         style={{
                                           borderColor: displayDiff === 'easy' ? 'rgba(52,211,153,0.3)' : displayDiff === 'medium' ? 'rgba(251,191,36,0.3)' : displayDiff === 'hard' ? 'rgba(248,113,113,0.3)' : 'rgba(148,163,184,0.3)',
                                           backgroundColor: displayDiff === 'easy' ? 'rgba(52,211,153,0.1)' : displayDiff === 'medium' ? 'rgba(251,191,36,0.1)' : displayDiff === 'hard' ? 'rgba(248,113,113,0.1)' : 'rgba(148,163,184,0.1)'
                                         }}
                                    />
                                    <div className={cn(
                                      "absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none opacity-50 group-hover/diff:opacity-100",
                                      displayDiff === 'easy' && "text-emerald-400",
                                      displayDiff === 'medium' && "text-amber-400",
                                      displayDiff === 'hard' && "text-red-400",
                                      displayDiff === 'uncategorized' && "text-slate-400"
                                    )}>
                                      <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                                    </div>
                                  </div>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                  {q.links.map((link, idx) => {
                                    const domain = new URL(link).hostname.replace('www.', '').split('.')[0];
                                    return (
                                      <a 
                                        key={idx}
                                        href={link} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="text-[10px] uppercase font-bold tracking-wide border border-slate-700 hover:border-indigo-400 hover:bg-slate-800 bg-slate-900 text-slate-400 hover:text-indigo-300 rounded px-2 py-0.5 transition-colors"
                                        onClick={(e) => e.stopPropagation()}
                                      >
                                        {domain}
                                      </a>
                                    );
                                  })}
                                </div>
                              </div>
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
