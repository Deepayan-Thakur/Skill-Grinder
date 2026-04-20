import React from 'react';
import { useProgress } from '../contexts/ProgressContext';
import { dsaData } from '../data/dsaData';

export default function LeetcodeStats() {
  const { progress, difficulties } = useProgress();

  let easyTotal = 0, mediumTotal = 0, hardTotal = 0, uncatTotal = 0;
  let easyDone = 0, mediumDone = 0, hardDone = 0, uncatDone = 0;

  dsaData.forEach(pattern => {
    pattern.questions.forEach(q => {
      const override = difficulties?.[q.id];
      let diff = override || q.difficulty;
      if (!diff) diff = 'uncategorized';
      diff = diff.toLowerCase();

      if (diff === 'easy') easyTotal++;
      else if (diff === 'medium') mediumTotal++;
      else if (diff === 'hard') hardTotal++;
      else uncatTotal++;

      if (progress[q.id]) {
        if (diff === 'easy') easyDone++;
        else if (diff === 'medium') mediumDone++;
        else if (diff === 'hard') hardDone++;
        else uncatDone++;
      }
    });
  });

  const total = easyTotal + mediumTotal + hardTotal + uncatTotal;
  const done = easyDone + mediumDone + hardDone + uncatDone;
  
  const getPercent = (d: number, t: number) => t === 0 ? 0 : (d / t) * 100;
  
  const radiusEasy = 40;
  const radiusMed = 30;
  const radiusHard = 20;
  const circEasy = 2 * Math.PI * radiusEasy;
  const circMed = 2 * Math.PI * radiusMed;
  const circHard = 2 * Math.PI * radiusHard;

  return (
    <div className="flex items-center gap-6">
      {/* Rings */}
      <div className="relative w-28 h-28 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          {/* Background tracks */}
          <circle cx="50" cy="50" r={radiusEasy} stroke="currentColor" strokeWidth="4" fill="none" className="text-emerald-500/10" />
          <circle cx="50" cy="50" r={radiusMed}  stroke="currentColor" strokeWidth="4" fill="none" className="text-amber-500/10" />
          <circle cx="50" cy="50" r={radiusHard} stroke="currentColor" strokeWidth="4" fill="none" className="text-red-500/10" />
          
          {/* Progress tracks */}
          <circle cx="50" cy="50" r={radiusEasy} stroke="currentColor" strokeWidth="4" fill="none" className="text-emerald-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.5)] transition-all duration-1000 ease-out" 
            strokeDasharray={circEasy} strokeDashoffset={circEasy - (getPercent(easyDone, easyTotal) / 100) * circEasy} strokeLinecap="round" />
          <circle cx="50" cy="50" r={radiusMed} stroke="currentColor" strokeWidth="4" fill="none" className="text-amber-500 drop-shadow-[0_0_8px_rgba(245,158,11,0.5)] transition-all duration-1000 ease-out" 
            strokeDasharray={circMed} strokeDashoffset={circMed - (getPercent(mediumDone, mediumTotal) / 100) * circMed} strokeLinecap="round" />
          <circle cx="50" cy="50" r={radiusHard} stroke="currentColor" strokeWidth="4" fill="none" className="text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.5)] transition-all duration-1000 ease-out" 
            strokeDasharray={circHard} strokeDashoffset={circHard - (getPercent(hardDone, hardTotal) / 100) * circHard} strokeLinecap="round" />
        </svg>
        <div className="absolute flex flex-col items-center justify-center">
          <span className="text-xl font-bold text-slate-100 leading-none">{done}</span>
          <span className="text-[10px] text-slate-400 font-semibold border-t border-slate-700/50 pt-0.5 mt-0.5 px-1">{total}</span>
        </div>
      </div>

      {/* Legend Stats */}
      <div className="flex-1 space-y-2">
        <div className="flex flex-col">
          <div className="flex justify-between items-end mb-1">
            <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">Easy</span>
            <span className="text-xs font-bold text-slate-300"><span className="text-emerald-400">{easyDone}</span><span className="text-slate-600">/{easyTotal}</span></span>
          </div>
        </div>
        <div className="flex flex-col">
          <div className="flex justify-between items-end mb-1">
            <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">Medium</span>
            <span className="text-xs font-bold text-slate-300"><span className="text-amber-400">{mediumDone}</span><span className="text-slate-600">/{mediumTotal}</span></span>
          </div>
        </div>
        <div className="flex flex-col">
          <div className="flex justify-between items-end mb-1">
            <span className="text-xs font-semibold text-red-500 uppercase tracking-wider">Hard</span>
            <span className="text-xs font-bold text-slate-300"><span className="text-red-500">{hardDone}</span><span className="text-slate-600">/{hardTotal}</span></span>
          </div>
        </div>
        
        {uncatTotal > 0 && (
          <div className="flex flex-col pt-1 border-t border-slate-800">
            <div className="flex justify-between items-end mb-1">
              <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Uncategorized</span>
              <span className="text-[10px] font-bold text-slate-300"><span className="text-slate-400">{uncatDone}</span><span className="text-slate-600">/{uncatTotal}</span></span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
