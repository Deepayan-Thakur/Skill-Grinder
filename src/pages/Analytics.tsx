import { useProgress } from '../contexts/ProgressContext';
import { dsaData } from '../data/dsaData';
import { aptitudeData } from '../data/aptitudeData';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function Analytics() {
  const { progress } = useProgress();

  const getDsaStats = () => {
    return dsaData.map(pattern => {
      const total = pattern.questions.length;
      const completed = pattern.questions.filter(q => progress[q.id]).length;
      return {
        subject: pattern.name.substring(0, 15) + '...',
        A: completed,
        fullMark: total,
      };
    });
  };

  const getAptitudeStats = () => {
    return aptitudeData.map(section => {
      const total = section.topics.length;
      const completed = section.topics.filter(t => progress[t.id]).length;
      return {
        name: section.name.split(' ')[0], 
        completed,
        remaining: total - completed,
        total
      };
    });
  };

  return (
    <div className="space-y-6 pb-20 md:pb-0 h-full flex flex-col relative z-10">
      <header>
        <h1 className="text-3xl font-extrabold tracking-tight text-white">Analytics</h1>
        <p className="text-slate-400 mt-1">Deep dive into your performance metrics.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1">
        
        {/* Radar Chart for DSA */}
        <div className="bg-slate-900/40 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-slate-800 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-500/10 rounded-full blur-[50px] -mr-10 -mt-10 transition-transform group-hover:scale-110 pointer-events-none" />
          <h2 className="font-bold text-sm uppercase tracking-wide text-slate-300 mb-6 relative z-10">DSA Mastery</h2>
          <div className="h-[300px] w-full relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={getDsaStats()}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 'dataMax']} tick={{ fill: '#64748b', fontSize: 10 }} />
                <Radar name="Completed" dataKey="A" stroke="#6366f1" fill="#6366f1" fillOpacity={0.4} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart for Aptitude */}
        <div className="bg-slate-900/40 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-slate-800 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-500/10 rounded-full blur-[50px] -mr-10 -mt-10 transition-transform group-hover:scale-110 pointer-events-none" />
          <h2 className="font-bold text-sm uppercase tracking-wide text-slate-300 mb-6 relative z-10">Aptitude Progress</h2>
          <div className="h-[300px] w-full relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={getAptitudeStats()}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: '1px solid #334155', backgroundColor: '#0f172a', color: '#f8fafc', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}
                  cursor={{ fill: '#1e293b' }}
                />
                <Bar dataKey="completed" stackId="a" fill="#6366f1" radius={[0, 0, 4, 4]} />
                <Bar dataKey="remaining" stackId="a" fill="#1e293b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}
