import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Goal {
  id: string;
  userId: string;
  type: 'predefined' | 'custom';
  predefinedId?: string;
  title: string;
  description?: string;
  createdAt: Date;
  isActive: boolean;
}

export interface DailyLog {
  id: string;
  goalId: string;
  date: string; // YYYY-MM-DD
  completed: boolean;
  completedAt?: Date;
  notes?: string;
}

interface GoalsStore {
  goals: Goal[];
  dailyLogs: DailyLog[];
  addGoal: (goal: Omit<Goal, 'id' | 'createdAt'>) => void;
  toggleGoalCompletion: (goalId: string, date: string) => void;
  getTodaysLogs: () => DailyLog[];
  getGoalStreak: (goalId: string) => number;
  getWeeklyConsistency: () => number;
}

const generateId = () => Math.random().toString(36).substring(2, 11);

export const useGoalsStore = create<GoalsStore>()(
  persist(
    (set, get) => ({
      goals: [],
      dailyLogs: [],

      addGoal: (goalData) => set((state) => ({
        goals: [...state.goals, {
          ...goalData,
          id: generateId(),
          createdAt: new Date(),
        }],
      })),

      toggleGoalCompletion: (goalId, date) => set((state) => {
        const existingLog = state.dailyLogs.find(log => log.goalId === goalId && log.date === date);
        const newLog: DailyLog = {
          id: existingLog?.id || generateId(),
          goalId,
          date,
          completed: !existingLog?.completed,
          completedAt: !existingLog?.completed ? new Date() : undefined,
        };

        const updatedLogs = existingLog
          ? state.dailyLogs.map(log => log.id === existingLog.id ? newLog : log)
          : [...state.dailyLogs, newLog];

        return { dailyLogs: updatedLogs };
      }),

      getTodaysLogs: () => {
        const today = new Date().toISOString().split('T')[0];
        return get().dailyLogs.filter(log => log.date === today);
      },

      getGoalStreak: (goalId) => {
        const logs = get().dailyLogs
          .filter(log => log.goalId === goalId && log.completed)
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

        let streak = 0;
        const today = new Date();
        let checkDate = new Date(today);

        for (let i = 0; i < logs.length; i++) {
          const logDate = new Date(logs[i].date);
          if (logDate.toDateString() === checkDate.toDateString()) {
            streak++;
            checkDate.setDate(checkDate.getDate() - 1);
          } else {
            break;
          }
        }

        return streak;
      },

      getWeeklyConsistency: () => {
        const today = new Date();
        const startOfWeek = new Date(today);
        startOfWeek.setDate(today.getDate() - today.getDay()); // Sunday as start

        const weekDays = [];
        for (let i = 0; i < 7; i++) {
          const date = new Date(startOfWeek);
          date.setDate(startOfWeek.getDate() + i);
          weekDays.push(date.toISOString().split('T')[0]);
        }

        let consistentDays = 0;
        weekDays.forEach(date => {
          const dayLogs = get().dailyLogs.filter(log => log.date === date);
          const goalsForDay = get().goals.length;
          const completedGoals = dayLogs.filter(log => log.completed).length;

          // Consider consistent if completed at least 60% of goals or at least 1 if few goals
          const threshold = Math.max(1, Math.floor(goalsForDay * 0.6));
          if (completedGoals >= threshold) {
            consistentDays++;
          }
        });

        return consistentDays;
      },
    }),
    {
      name: 'goals-storage',
    }
  )
);