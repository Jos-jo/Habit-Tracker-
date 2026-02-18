
export type HabitStatus = 'completed' | 'skipped' | 'none';

export interface Habit {
  id: string;
  name: string;
  icon: string;
  color: string;
  goal: string;
  createdAt: number;
}

export interface DailyLog {
  date: string; // YYYY-MM-DD
  status: HabitStatus;
}

export interface HabitData extends Habit {
  logs: Record<string, HabitStatus>;
}

export interface AppState {
  habits: HabitData[];
  selectedDate: string;
  isFirstRun: boolean;
}

export interface StreakStats {
  current: number;
  longest: number;
  lastCompletedDate: string | null;
}
