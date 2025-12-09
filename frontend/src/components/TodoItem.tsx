import React from 'react';
import { Todo, Category } from '../types';
import { formatDate, isOverdue, getCategoryById } from '../utils/helpers';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { updateTodo, deleteTodo } from '../store/todoSlice';

interface TodoItemProps {
  todo: Todo;
  onEdit: (todo: Todo) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onEdit }) => {
  const dispatch = useAppDispatch();
  const categories = useAppSelector((state) => state.categories.categories);
  const category = getCategoryById(categories, todo.categoryId);

  const handleToggleComplete = () => {
    dispatch(updateTodo({ id: todo.id, updates: { completed: !todo.completed } }));
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      dispatch(deleteTodo(todo.id));
    }
  };

  const overdue = isOverdue(todo.dueDate) && !todo.completed;

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''} ${overdue ? 'overdue' : ''}`}>
      <div className="todo-header">
        <div className="todo-title-row">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={handleToggleComplete}
            className="todo-checkbox"
          />
          <h3 className="todo-title">{todo.title}</h3>
        </div>
        <div className="todo-actions">
          <button onClick={() => onEdit(todo)} className="btn btn-sm btn-secondary">
            Edit
          </button>
          <button onClick={handleDelete} className="btn btn-sm btn-danger">
            Delete
          </button>
        </div>
      </div>

      <p className="todo-description">{todo.description}</p>

      <div className="todo-meta">
        <span
          className="category-badge"
          style={{ backgroundColor: category?.color || '#3b82f6' }}
        >
          {category?.name || 'Unknown'}
        </span>
        <span className={`due-date ${overdue ? 'overdue' : ''}`}>
          Due: {formatDate(todo.dueDate)}
        </span>
      </div>
    </div>
  );
};

export default TodoItem;

