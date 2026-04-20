import { useProgress } from '../contexts/ProgressContext';
import { ActivityCalendar } from 'react-activity-calendar';
import { dsaData } from '../data/dsaData';
import { aptitudeData } from '../data/aptitudeData';
import LeetcodeStats from '../components/LeetcodeStats';

export default function Dashboard() {
  const { progress, getProgressByDate } = useProgress();

  const totalDsa = dsaData.reduce((acc, curr) => acc + curr.questions.length, 0);
  const totalApt = aptitudeData.reduce((acc, curr) => acc + curr.topics.length, 0);

  const completedDsa = Object.values(progress).filter((p: any) => p.category === 'DSA').length;
  const completedApt = Object.values(progress).filter((p: any) => p.category === 'Aptitude').length;

  const dsaPercent = Math.round((completedDsa / totalDsa) * 100) || 0;
  const aptPercent = Math.round((completedApt / totalApt) * 100) || 0;

  const activityData = getProgressByDate();

  // Filter data for calendar (last 365 days or just general)
  // Calendar needs an array of { date: 'YYYY-MM-DD', count: number, level: number }
  const calendarData = activityData.map(item => {
    let level = 0;
    if (item.count > 0) level = 1;
    if (item.count >= 2) level = 2;
    if (item.count >= 4) level = 3;
    if (item.count >= 6) level = 4;
    return { ...item, level };
  });

  // Ensure calendar has at least a start and end date to draw properly if data is sparse
  if (calendarData.length === 0) {
    const today = new Date().toISOString().split('T')[0];
    calendarData.push({ date: today, count: 0, level: 0 });
  }

  return (
    <div className="space-y-6 pb-20 md:pb-0 h-full flex flex-col relative z-10">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">Academic Dashboard</h1>
          <p className="text-slate-400 mt-1">Overview of your preparation progress.</p>
        </div>
        <div className="text-left md:text-right">
          <div className="text-xs font-bold text-slate-500 uppercase">Overall Progress</div>
          <div className="text-2xl font-black text-indigo-400">{Math.round((dsaPercent + aptPercent) / 2)}%</div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* DSA Stat Card */}
        <div className="bg-slate-900/40 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-slate-800 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-[40px] -mr-10 -mt-10 transition-transform group-hover:scale-110 pointer-events-none" />
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-sm uppercase tracking-wide text-slate-300">DSA Breakdown</h3>
              <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full font-bold">{completedDsa}/{totalDsa} Completed</span>
            </div>
            
            <div className="flex-1">
              <LeetcodeStats />
            </div>
          </div>
        </div>

        {/* Aptitude Stat Card */}
        <div className="bg-slate-900/40 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-slate-800 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-[40px] -mr-10 -mt-10 transition-transform group-hover:scale-110 pointer-events-none" />
          <div className="relative z-10">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-sm uppercase tracking-wide text-slate-300">Syllabus Tracking (Aptitude)</h3>
               <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full font-bold">{completedApt}/{totalApt} Completed</span>
            </div>
            <div className="flex justify-between items-end mb-2">
              <h2 className="text-xl font-bold text-white">Aptitude & Reasoning</h2>
              <span className="text-2xl font-black text-indigo-400">{aptPercent}%</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-2 mb-2">
              <div className="bg-indigo-500 h-2 rounded-full" style={{ width: `${aptPercent}%` }}></div>
            </div>
            <p className="text-sm text-slate-400">{completedApt} of {totalApt} topics completed</p>
          </div>
        </div>
      </div>

      <div className="bg-slate-900/40 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-slate-800 overflow-x-auto flex-1">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold text-sm uppercase tracking-wide text-slate-300">Preparation Consistency</h3>
        </div>
        <div className="min-w-[700px]">
          <ActivityCalendar 
            data={calendarData} 
            theme={{
              light: ['#1e293b', '#6366f1', '#4f46e5', '#4338ca', '#3730a3'],
              dark: ['#1e293b', '#6366f1', '#4f46e5', '#4338ca', '#3730a3']
            }}
            colorScheme="dark"
            labels={{
              legend: {
                less: 'Less',
                more: 'More'
              },
              months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
              totalCount: '{{count}} completions in the last year',
            }}
          />
        </div>
      </div>
    </div>
  );
}
