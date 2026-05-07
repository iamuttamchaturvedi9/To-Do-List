import React, { useEffect, useState, useCallback } from 'react';
import { TodoItem, FilterType } from './types/todo';
import { todoService } from './services/todoService';
import { AddTodoForm } from './components/AddTodoForm';
import { TodoTable } from './components/TodoTable';
import { FilterBar } from './components/FilterBar';

const App: React.FC = () => {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [loadError, setLoadError] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchTodos = useCallback(async () => {
    setLoading(true);
    try {
      const data = await todoService.getAll();
      setTodos(data);
      setLoadError('');
    } catch {
      setLoadError('Could not connect to the server. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchTodos(); }, [fetchTodos]);

  const handleAdd = async (dto: Parameters<typeof todoService.create>[0]) => {
    const newItem = await todoService.create(dto);
    setTodos(prev => [...prev, newItem]);
  };

  const handleToggle = async (id: number) => {
    const updated = await todoService.toggleComplete(id);
    setTodos(prev => prev.map(t => t.id === id ? updated : t));
  };

  const handleDelete = async (id: number) => {
    await todoService.delete(id);
    setTodos(prev => prev.filter(t => t.id !== id));
  };

  const activeCount = todos.filter(t => !t.isCompleted).length;

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">todos</h1>
      </header>

      <main className="app__main">
        <AddTodoForm onAdd={handleAdd} />

        {loadError && (
          <div className="app__error">{loadError}</div>
        )}

        {loading ? (
          <p className="loading-message">Loading tasks…</p>
        ) : (
          <TodoTable
            items={todos}
            filter={filter}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        )}

        <FilterBar
          filter={filter}
          activeCount={activeCount}
          totalCount={todos.length}
          onFilterChange={setFilter}
        />
      </main>
    </div>
  );
};

export default App;
