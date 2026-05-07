import React, { useState } from 'react';
import { CreateTodoDto } from '../types/todo';

interface Props {
  onAdd: (dto: CreateTodoDto) => Promise<void>;
}

export const AddTodoForm: React.FC<Props> = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [deadline, setDeadline] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (title.trim().length <= 10) {
      setError('Task must be longer than 10 characters.');
      return;
    }

    setLoading(true);
    try {
      await onAdd({
        title: title.trim(),
        deadline: deadline || null,
      });
      setTitle('');
      setDeadline('');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to add task.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-form">
      <div className="add-form__row">
        <input
          type="text"
          className="add-form__input"
          placeholder="What needs to be done? (min. 11 characters)"
          value={title}
          onChange={e => { setTitle(e.target.value); setError(''); }}
          disabled={loading}
        />
        <input
          type="date"
          className="add-form__date"
          value={deadline}
          min={new Date().toISOString().split('T')[0]}
          onChange={e => setDeadline(e.target.value)}
          disabled={loading}
          title="Set deadline (optional)"
        />
        <button type="submit" className="add-form__btn" disabled={loading}>
          {loading ? 'Adding…' : 'Add'}
        </button>
      </div>
      {error && <p className="add-form__error">{error}</p>}
    </form>
  );
};
