
import { AppState, HabitData } from '../types';

const STORAGE_KEY = 'rise_habit_tracker_state';

export const saveState = (state: Partial<AppState>) => {
  try {
    const existing = loadState();
    const newState = { ...existing, ...state };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
  } catch (err) {
    console.error('Failed to save state:', err);
  }
};

export const loadState = (): AppState | null => {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY);
    if (serialized === null) return null;
    return JSON.parse(serialized);
  } catch (err) {
    console.error('Failed to load state:', err);
    return null;
  }
};

export const calculateStreak = (logs: Record<string, string>) => {
  const dates = Object.keys(logs).sort().reverse();
  let current = 0;
  let longest = 0;
  let tempStreak = 0;

  const todayStr = new Date().toISOString().split('T')[0];
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split('T')[0];

  // We check from today backwards
  let checkDate = new Date();
  while (true) {
    const dateStr = checkDate.toISOString().split('T')[0];
    const status = logs[dateStr];

    if (status === 'completed') {
      current++;
    } else if (status === 'skipped') {
      // Don't break the streak for skipped days, but don't increment
    } else {
      // If it's today and not filled, we don't break yet
      if (dateStr === todayStr) {
        // Just continue
      } else {
        break; // Habit missed, streak broken
      }
    }
    checkDate.setDate(checkDate.getDate() - 1);
  }

  // Calculate longest
  const sortedDates = Object.keys(logs).sort();
  sortedDates.forEach((date) => {
    if (logs[date] === 'completed') {
      tempStreak++;
    } else if (logs[date] === 'skipped') {
      // Keep going
    } else {
      longest = Math.max(longest, tempStreak);
      tempStreak = 0;
    }
  });
  longest = Math.max(longest, tempStreak);

  return { current, longest };
};
