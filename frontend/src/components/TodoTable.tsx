import React from 'react';
import { TodoItem, FilterType } from '../types/todo';

interface Props {
  items: TodoItem[];
  filter: FilterType;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

function isOverdue(item: TodoItem): boolean {
  if (!item.deadline || item.isCompleted) return false;
  return new Date(item.deadline) < new Date(new Date().toDateString());
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('de-DE', {
    day: '2-digit', month: '2-digit', year: 'numeric',
  });
}

export const TodoTable: React.FC<Props> = ({ items, filter, onToggle, onDelete }) => {
  const filtered = items.filter(item => {
    if (filter === 'active') return !item.isCompleted;
    if (filter === 'completed') return item.isCompleted;
    return true;
  });

  if (filtered.length === 0) {
    return <p className="empty-message">No tasks to display.</p>;
  }

  return (
    <table className="todo-table">
      <thead>
        <tr>
          <th className="todo-table__col-check">Done</th>
          <th className="todo-table__col-title">Task</th>
          <th className="todo-table__col-created">Created</th>
          <th className="todo-table__col-deadline">Deadline</th>
          <th className="todo-table__col-actions">Actions</th>
        </tr>
      </thead>
      <tbody>
        {filtered.map(item => {
          const overdue = isOverdue(item);
          return (
            <tr
              key={item.id}
              className={[
                'todo-table__row',
                item.isCompleted ? 'todo-table__row--completed' : '',
                overdue ? 'todo-table__row--overdue' : '',
              ].join(' ')}
            >
              <td className="todo-table__cell todo-table__cell--center">
                <input
                  type="checkbox"
                  checked={item.isCompleted}
                  onChange={() => onToggle(item.id)}
                  className="todo-table__checkbox"
                  title={item.isCompleted ? 'Mark as active' : 'Mark as done'}
                />
              </td>
              <td className="todo-table__cell">
                <span className="todo-table__title">{item.title}</span>
                {overdue && <span className="todo-table__badge todo-table__badge--overdue">Overdue</span>}
              </td>
              <td className="todo-table__cell todo-table__cell--meta">
                {formatDate(item.createdAt)}
              </td>
              <td className="todo-table__cell todo-table__cell--meta">
                {item.deadline ? formatDate(item.deadline) : <span className="todo-table__none">—</span>}
              </td>
              <td className="todo-table__cell todo-table__cell--center">
                <button
                  className="todo-table__delete-btn"
                  onClick={() => onDelete(item.id)}
                  title="Delete task"
                >
                  ✕
                </button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};
