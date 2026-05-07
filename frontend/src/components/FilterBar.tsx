import React from 'react';
import { FilterType } from '../types/todo';

interface Props {
  filter: FilterType;
  activeCount: number;
  totalCount: number;
  onFilterChange: (f: FilterType) => void;
}

export const FilterBar: React.FC<Props> = ({ filter, activeCount, totalCount, onFilterChange }) => {
  const filters: FilterType[] = ['all', 'active', 'completed'];

  return (
    <div className="filter-bar">
      <span className="filter-bar__count">
        {activeCount} of {totalCount} item{totalCount !== 1 ? 's' : ''} left
      </span>
      <div className="filter-bar__buttons">
        {filters.map(f => (
          <button
            key={f}
            className={`filter-bar__btn${filter === f ? ' filter-bar__btn--active' : ''}`}
            onClick={() => onFilterChange(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>
    </div>
  );
};
