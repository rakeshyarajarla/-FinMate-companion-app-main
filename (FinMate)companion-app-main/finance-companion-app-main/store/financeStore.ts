import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string;
  notes?: string;
}

export interface Goal {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  deadline?: string;
}

interface FinanceState {
  transactions: Transaction[];
  goals: Goal[];
  monthlyBudget: number;
  addTransaction: (tx: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
  addGoal: (goal: Omit<Goal, 'id' | 'currentAmount'>) => void;
  updateGoalProgress: (id: string, amount: number) => void;
  deleteGoal: (id: string) => void;
  setMonthlyBudget: (amount: number) => void;
}

// Initial mock data to ensure the app doesn't look empty on first load (useful for the assignment)
const initialTransactions: Transaction[] = [
  { id: '1', amount: 4200, type: 'income', category: 'Salary', date: new Date().toISOString() },
  { id: '2', amount: 150, type: 'expense', category: 'Groceries', date: new Date(Date.now() - 86400000).toISOString() },
  { id: '3', amount: 60, type: 'expense', category: 'Transport', date: new Date(Date.now() - 86400000 * 2).toISOString() },
  { id: '4', amount: 200, type: 'expense', category: 'Dining', date: new Date(Date.now() - 86400000 * 3).toISOString() }
];

const initialGoals: Goal[] = [
  { id: '1', title: 'Emergency Fund', targetAmount: 5000, currentAmount: 1200 },
  { id: '2', title: 'No Spend Challenge (Food)', targetAmount: 200, currentAmount: 50 }
];

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set) => ({
      transactions: initialTransactions,
      goals: initialGoals,
      monthlyBudget: 1000,
      setMonthlyBudget: (amount) => set({ monthlyBudget: amount }),
      addTransaction: (tx) => set((state) => ({
        transactions: [{ ...tx, id: Date.now().toString() }, ...state.transactions]
      })),
      deleteTransaction: (id) => set((state) => ({
        transactions: state.transactions.filter(t => t.id !== id)
      })),
      addGoal: (goal) => set((state) => ({
        goals: [{ ...goal, id: Date.now().toString(), currentAmount: 0 }, ...state.goals]
      })),
      updateGoalProgress: (id, amount) => set((state) => ({
        goals: state.goals.map(g => g.id === id ? { ...g, currentAmount: g.currentAmount + amount } : g)
      })),
      deleteGoal: (id) => set((state) => ({
         goals: state.goals.filter(g => g.id !== id)
      }))
    }),
    {
      name: 'finance-state-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
