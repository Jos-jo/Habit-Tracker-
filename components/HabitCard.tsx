
import React from 'react';
import { HabitData, HabitStatus } from '../types';
import { HABIT_ICONS, COLORS } from '../constants';
import { calculateStreak } from '../services/localStorageService';

interface HabitCardProps {
  habit: HabitData;
  date: string;
  onUpdate: (id: string, status: HabitStatus) => void;
}

export const HabitCard: React.FC<HabitCardProps> = ({ habit, date, onUpdate }) => {
  const status = habit.logs[date] || 'none';
  const { current } = calculateStreak(habit.logs);
  
  const Icon = (HABIT_ICONS as any)[habit.icon] || HABIT_ICONS.Water;

  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between transition-all active:scale-95">
      <div className="flex items-center gap-4">
        <div 
          className="w-12 h-12 rounded-xl flex items-center justify-center text-white"
          style={{ backgroundColor: habit.color }}
        >
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <h3 className="font-semibold text-slate-800">{habit.name}</h3>
          <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
            <span>{habit.goal}</span>
            {current > 0 && (
              <span className="flex items-center gap-0.5 text-orange-500">
                <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24"><path d="M12 2c1.7 0 3 1.3 3 3 0 2-2.5 3.5-3 5-.5-1.5-3-3-3-5 0-1.7 1.3-3 3-3zM7.5 10c1.7 0 3 1.3 3 3 0 2-2.5 3.5-3 5-.5-1.5-3-3-3-5 0-1.7 1.3-3 3-3zm9 0c1.7 0 3 1.3 3 3 0 2-2.5 3.5-3 5-.5-1.5-3-3-3-5 0-1.7 1.3-3 3-3z"/></svg>
                {current} day streak
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onUpdate(habit.id, status === 'skipped' ? 'none' : 'skipped')}
          className={`p-2 rounded-lg transition-colors ${
            status === 'skipped' 
              ? 'bg-slate-200 text-slate-600' 
              : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
          }`}
          title="Mark as skipped (protects streak)"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </button>
        <button
          onClick={() => onUpdate(habit.id, status === 'completed' ? 'none' : 'completed')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            status === 'completed'
              ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          {status === 'completed' ? 'Done' : 'Check'}
        </button>
      </div>
    </div>
  );
};
