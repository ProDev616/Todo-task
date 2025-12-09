import React from 'react';
import { FilterStatus, SortOption } from '../types';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { setFilter, setSortBy } from '../store/todoSlice';

const FilterSortBar: React.FC = () => {
  const dispatch = useAppDispatch();
  const filter = useAppSelector((state) => state.todos.filter);
  const sortBy = useAppSelector((state) => state.todos.sortBy);

  return (
    <div className="filter-sort-bar">
      <div className="filter-group">
        <label>Filter:</label>
        <div className="button-group">
          <button
            className={`btn btn-sm ${filter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => dispatch(setFilter('all'))}
          >
            All
          </button>
          <button
            className={`btn btn-sm ${filter === 'active' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => dispatch(setFilter('active'))}
          >
            Active
          </button>
          <button
            className={`btn btn-sm ${filter === 'completed' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => dispatch(setFilter('completed'))}
          >
            Completed
          </button>
        </div>
      </div>

      <div className="sort-group">
        <label>Sort by:</label>
        <select
          value={sortBy}
          onChange={(e) => dispatch(setSortBy(e.target.value as SortOption))}
          className="sort-select"
        >
          <option value="dueDate">Due Date</option>
          <option value="createdAt">Creation Date</option>
        </select>
      </div>
    </div>
  );
};

export default FilterSortBar;

