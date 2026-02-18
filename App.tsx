
import React, { useState, useEffect, useCallback } from 'react';
import { HabitData, HabitStatus } from './types';
import { INITIAL_HABITS } from './constants';
import { loadState, saveState } from './services/localStorageService';
import { HabitCard } from './components/HabitCard';
import { DateScroll } from './components/DateScroll';
import { StatsSummary } from './components/StatsSummary';
import { getHabitCoachAdvice } from './services/geminiService';

const App: React.FC = () => {
  const [habits, setHabits] = useState<HabitData[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [coachAdvice, setCoachAdvice] = useState<string>('Welcome back! Ready for your morning routine?');
  const [isSyncing, setIsSyncing] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  // Initialize state from local storage
  useEffect(() => {
    const stored = loadState();
    if (stored && stored.habits) {
      setHabits(stored.habits);
    } else {
      setHabits(INITIAL_HABITS);
      saveState({ habits: INITIAL_HABITS, isFirstRun: false });
    }

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // AI Coaching Logic
  useEffect(() => {
    const fetchAdvice = async () => {
      if (habits.length > 0) {
        const advice = await getHabitCoachAdvice(habits);
        setCoachAdvice(advice);
      }
    };
    
    // Fetch advice once daily or on startup
    fetchAdvice();
  }, [habits.length]);

  const updateHabitStatus = useCallback((id: string, status: HabitStatus) => {
    setHabits(prev => {
      const next = prev.map(h => {
        if (h.id === id) {
          const newLogs = { ...h.logs, [selectedDate]: status };
          // If status is none, remove the entry to keep storage clean
          if (status === 'none') {
            delete newLogs[selectedDate];
          }
          return { ...h, logs: newLogs };
        }
        return h;
      });
      saveState({ habits: next });
      return next;
    });

    // Simulate sync
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 800);
  }, [selectedDate]);

  return (
    <div className="max-w-md mx-auto min-h-screen pb-32 flex flex-col relative bg-slate-50">
      {/* Header */}
      <header className="px-6 pt-8 pb-4 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Rise</h1>
          <p className="text-slate-500 font-medium text-sm">Remote Work Routine</p>
        </div>
        <div className="flex items-center gap-2">
           <div className={`w-2 h-2 rounded-full ${isOnline ? 'bg-emerald-500' : 'bg-slate-300'}`} />
           <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
             {isOnline ? (isSyncing ? 'Syncing...' : 'Online') : 'Offline'}
           </span>
        </div>
      </header>

      {/* Date Selector */}
      <DateScroll selectedDate={selectedDate} onSelect={setSelectedDate} />

      {/* AI Coach Snippet */}
      <div className="mx-6 mb-6">
        <div className="bg-gradient-to-br from-indigo-500 to-violet-600 p-5 rounded-3xl shadow-xl shadow-indigo-100 text-white">
          <div className="flex items-center gap-2 mb-2 opacity-80">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="text-[10px] font-bold uppercase tracking-widest">Routine Coach</span>
          </div>
          <p className="text-sm font-medium leading-relaxed">
            "{coachAdvice}"
          </p>
        </div>
      </div>

      {/* Stats */}
      <StatsSummary habits={habits} />

      {/* Habits List */}
      <div className="px-6 space-y-3">
        <div className="flex justify-between items-center mb-1">
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Today's Habits</h2>
          <span className="text-xs font-semibold text-emerald-500">
            {habits.filter(h => h.logs[selectedDate] === 'completed').length} / {habits.length}
          </span>
        </div>
        {habits.map(habit => (
          <HabitCard 
            key={habit.id} 
            habit={habit} 
            date={selectedDate}
            onUpdate={updateHabitStatus}
          />
        ))}
      </div>

      {/* Sticky Bottom Add Button */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-full max-w-md px-6 flex justify-center">
         <button className="bg-slate-900 text-white px-8 py-4 rounded-full shadow-2xl shadow-slate-400 flex items-center gap-3 font-bold active:scale-95 transition-transform">
           <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
           </svg>
           Add Habit
         </button>
      </div>

      {/* Mobile Indicator Bar */}
      <div className="fixed bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-slate-200 rounded-full" />
    </div>
  );
};

export default App;
