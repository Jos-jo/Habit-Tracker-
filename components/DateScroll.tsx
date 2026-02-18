
import React, { useRef, useEffect } from 'react';

interface DateScrollProps {
  selectedDate: string;
  onSelect: (date: string) => void;
}

export const DateScroll: React.FC<DateScrollProps> = ({ selectedDate, onSelect }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // Generate last 14 days
  const days = Array.from({ length: 14 }).map((_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - i);
    return {
      full: date.toISOString().split('T')[0],
      day: date.toLocaleDateString('en-US', { weekday: 'short' }),
      num: date.getDate(),
    };
  }).reverse();

  useEffect(() => {
    if (scrollRef.current) {
      const activeEl = scrollRef.current.querySelector('[data-active="true"]');
      if (activeEl) {
        activeEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    }
  }, [selectedDate]);

  return (
    <div className="sticky top-0 bg-slate-50/80 backdrop-blur-md z-10 pt-4 pb-2">
      <div 
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto px-6 hide-scrollbar pb-2"
      >
        {days.map((d) => (
          <button
            key={d.full}
            data-active={d.full === selectedDate}
            onClick={() => onSelect(d.full)}
            className={`flex flex-col items-center min-w-[56px] py-3 rounded-2xl transition-all ${
              d.full === selectedDate
                ? 'bg-slate-900 text-white shadow-xl shadow-slate-200'
                : 'bg-white text-slate-500 border border-slate-100'
            }`}
          >
            <span className="text-[10px] uppercase font-bold tracking-wider mb-1 opacity-70">
              {d.day}
            </span>
            <span className="text-lg font-bold">
              {d.num}
            </span>
            {d.full === new Date().toISOString().split('T')[0] && (
              <div className={`w-1 h-1 rounded-full mt-1 ${d.full === selectedDate ? 'bg-white' : 'bg-emerald-500'}`} />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};
