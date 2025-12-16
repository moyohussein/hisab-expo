import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: string;
  createdAt: Date;
  currentGoalSlots: number;
  maxGoalSlots: number;
  consecutiveConsistentWeeks: number;
  ramadanChallengeJoined?: boolean;
  ramadanChallengeStartDate?: Date;
}

interface UserStore {
  user: User | null;
  setUser: (user: User) => void;
  updateGoalSlots: (current: number, max: number) => void;
  checkAndUnlockGoals: (weeklyConsistency: number) => boolean;
  joinRamadanChallenge: () => void;
}

export const useUserStore = create<UserStore>()(
  persist(
    (set, get) => ({
      user: null,
      setUser: (user) => set({ user }),
      updateGoalSlots: (current, max) => set((state) => ({
        user: state.user ? { ...state.user, currentGoalSlots: current, maxGoalSlots: max } : null
      })),
      checkAndUnlockGoals: (weeklyConsistency) => {
        const user = get().user;
        if (!user) return false;

        if (weeklyConsistency >= 5) { // 5/7 days consistent
          const newConsecutiveWeeks = user.consecutiveConsistentWeeks + 1;
          let newMaxSlots = user.maxGoalSlots;

          // Unlock logic based on consecutive weeks
          if (newConsecutiveWeeks >= 1 && user.maxGoalSlots === 2) {
            newMaxSlots = 3;
          } else if (newConsecutiveWeeks >= 2 && user.maxGoalSlots === 3) {
            newMaxSlots = 4;
          } else if (newConsecutiveWeeks >= 2 && user.maxGoalSlots === 4) {
            newMaxSlots = 5;
          } else if (newConsecutiveWeeks >= 3 && user.maxGoalSlots >= 5) {
            newMaxSlots = Math.min(user.maxGoalSlots + 1, 6);
          }

          if (newMaxSlots > user.maxGoalSlots) {
            set({
              user: {
                ...user,
                maxGoalSlots: newMaxSlots,
                consecutiveConsistentWeeks: newConsecutiveWeeks,
              }
            });
            return true; // Unlocked new goals
          } else {
            set({
              user: {
                ...user,
                consecutiveConsistentWeeks: newConsecutiveWeeks,
              }
            });
          }
        } else {
          // Reset consecutive weeks if not consistent
          if (user.consecutiveConsistentWeeks > 0) {
            set({
              user: {
                ...user,
                consecutiveConsistentWeeks: 0,
              }
            });
          }
        }
        return false;
      },

      joinRamadanChallenge: () => {
        const user = get().user;
        if (user) {
          set({
            user: {
              ...user,
              ramadanChallengeJoined: true,
              ramadanChallengeStartDate: new Date(),
            }
          });
        }
      },
    }),
    {
      name: 'user-storage',
    }
  )
);