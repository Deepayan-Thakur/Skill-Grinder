import { useState } from 'react';
import { aptitudeData } from '../data/aptitudeData';
import { useProgress } from '../contexts/ProgressContext';
import { CheckCircle2, Circle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

export default function Aptitude() {
  const { progress, toggleItem } = useProgress();
  const [expandedSection, setExpandedSection] = useState<string | null>(aptitudeData[0].id);

  const handleToggle = (topicId: string, topicName: string, categoryName: string) => {
    toggleItem(topicId, 'Aptitude', topicName, categoryName);
  };

  return (
    <div className="space-y-6 pb-20 md:pb-0 font-sans h-full flex flex-col relative z-10">
      <header>
        <h1 className="text-3xl font-extrabold tracking-tight text-white">Aptitude & Reasoning</h1>
        <p className="text-slate-400 mt-1">Complete syllabus coverage for aptitude tests.</p>
      </header>

      <div className="space-y-6 flex-1">
        {aptitudeData.map((section) => {
          const completedCount = section.topics.filter(t => progress[t.id]).length;
          const totalCount = section.topics.length;
          const isExpanded = expandedSection === section.id;

          return (
            <div key={section.id} className="bg-slate-900/40 backdrop-blur-md rounded-2xl shadow-sm border border-slate-800 overflow-hidden flex flex-col">
              <button 
                onClick={() => setExpandedSection(isExpanded ? null : section.id)}
                className="w-full p-4 border-b border-slate-800 bg-slate-900/80 flex items-center justify-between hover:bg-slate-800 transition-colors text-left"
              >
                <div>
                  <h2 className="font-bold text-sm uppercase tracking-wide text-slate-200">{section.name}</h2>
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
                      {section.topics.map((topic) => {
                        const isDone = !!progress[topic.id];
                        return (
                          <li key={topic.id}>
                            <label className={cn(
                              "flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors border",
                              isDone ? "bg-slate-800/60 border-slate-700/50" : "hover:bg-slate-800/40 border-transparent hover:border-slate-700/50"
                            )}>
                              <button 
                                onClick={(e) => { e.preventDefault(); handleToggle(topic.id, topic.name, section.name); }}
                                className={cn(
                                  "flex-shrink-0 transition-colors w-4 h-4 rounded border flex items-center justify-center", 
                                  isDone ? "bg-indigo-500 border-indigo-500 text-white" : "border-slate-600 bg-slate-900/50 text-transparent"
                                )}
                              >
                                {isDone && <CheckCircle2 size={12} strokeWidth={3} />}
                              </button>
                              <div className="flex-1 flex flex-wrap items-center justify-between gap-4">
                                <span className={cn("text-sm transition-colors", isDone ? "text-slate-500 line-through" : "text-slate-200 font-medium")}>
                                  {topic.name}
                                </span>
                                {topic.weightage && (
                                  <span className="text-[10px] font-bold uppercase tracking-wide text-indigo-400">
                                    {topic.weightage}
                                  </span>
                                )}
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
