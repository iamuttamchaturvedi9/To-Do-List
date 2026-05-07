import { TodoItem, CreateTodoDto } from '../types/todo';

const BASE_URL = '/api/todoitems';

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: 'An error occurred' }));
    throw new Error(err.message || `HTTP ${res.status}`);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

export const todoService = {
  async getAll(): Promise<TodoItem[]> {
    const res = await fetch(BASE_URL);
    return handleResponse<TodoItem[]>(res);
  },

  async create(dto: CreateTodoDto): Promise<TodoItem> {
    const res = await fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...dto, id: 0, isCompleted: false }),
    });
    return handleResponse<TodoItem>(res);
  },

  async toggleComplete(id: number): Promise<TodoItem> {
    const res = await fetch(`${BASE_URL}/${id}/complete`, { method: 'PATCH' });
    return handleResponse<TodoItem>(res);
  },

  async delete(id: number): Promise<void> {
    const res = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
    return handleResponse<void>(res);
  },
};
