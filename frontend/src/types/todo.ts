export interface TodoItem {
  id: number;
  title: string;
  isCompleted: boolean;
  createdAt: string;
  deadline?: string | null;
}

export type FilterType = 'all' | 'active' | 'completed';

export interface CreateTodoDto {
  title: string;
  deadline?: string | null;
}
