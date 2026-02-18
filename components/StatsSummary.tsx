
import React from 'react';
import { BarChart, Bar, XAxis, ResponsiveContainer, Cell, Tooltip } from 'recharts';
import { HabitData } from '../types';

interface StatsSummaryProps {
  habits: HabitData[];
}

export const StatsSummary: React.FC<StatsSummaryProps> = ({ habits }) => {
  // Get last 7 days completion count
  const data = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    
    const count = habits.reduce((acc, h) => {
      return acc + (h.logs[dateStr] === 'completed' ? 1 : 0);
    }, 0);

    return {
      name: d.toLocaleDateString('en-US', { weekday: 'short' }),
      count,
      fullDate: dateStr
    };
  }).reverse();

  const totalPossible = habits.length;

  return (
    <div className="bg-white mx-6 p-5 rounded-3xl shadow-sm border border-slate-100 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-slate-800">Weekly Progress</h2>
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Consistency</span>
      </div>
      
      <div className="h-32 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <Tooltip 
              cursor={{ fill: '#f8fafc' }}
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-slate-900 text-white px-2 py-1 rounded text-[10px] font-bold">
                      {payload[0].value} / {totalPossible}
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar dataKey="count" radius={[4, 4, 4, 4]}>
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.count === totalPossible ? '#10b981' : entry.count > 0 ? '#6366f1' : '#e2e8f0'} 
                />
              ))}
            </Bar>
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 600 }}
              interval={0}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
