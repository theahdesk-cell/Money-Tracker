
export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  category: string;
  note: string;
  date: string;
  tags: string[];
}

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
}

export interface UnlockState {
  isUnlocked: boolean;
  expiresAt: string | null;
  lastUnlockDate: string | null;
}

export interface AppConfig {
  unlockDurationHours: number;
  minWebsiteVisitSeconds: number;
  unlimitedMode: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export type AppTab = 'dashboard' | 'money' | 'todo' | 'ai-writer' | 'ai-image' | 'ai-chat' | 'toolkit' | 'admin' | 'unlock';
