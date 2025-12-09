import React from 'react';
import { Todo, Category } from '../types';
import { filterTodos, sortTodos, groupTodosByCategory } from '../utils/helpers';
import { useAppSelector } from '../store/hooks';
import TodoItem from './TodoItem';

interface TodoListProps {
  onEdit: (todo: Todo) => void;
}

const TodoList: React.FC<TodoListProps> = ({ onEdit }) => {
  const todos = useAppSelector((state) => state.todos.todos);
  const categories = useAppSelector((state) => state.categories.categories);
  const filter = useAppSelector((state) => state.todos.filter);
  const sortBy = useAppSelector((state) => state.todos.sortBy);

  const filteredTodos = filterTodos(todos, filter);
  const sortedTodos = sortTodos(filteredTodos, sortBy);
  const groupedTodos = groupTodosByCategory(sortedTodos, categories);

  if (sortedTodos.length === 0) {
    return (
      <div className="empty-state">
        <p>No todos found. Create your first todo to get started!</p>
      </div>
    );
  }

  return (
    <div className="todo-list">
      {Array.from(groupedTodos.entries()).map(([categoryId, categoryTodos]) => {
        if (categoryTodos.length === 0) return null;
        
        const category = categories.find((cat) => cat.id === categoryId);
        return (
          <div key={categoryId} className="category-group">
            <h2
              className="category-title"
              style={{ borderLeftColor: category?.color || '#3b82f6' }}
            >
              {category?.name || 'Unknown Category'}
              <span className="todo-count">({categoryTodos.length})</span>
            </h2>
            <div className="todos-container">
              {categoryTodos.map((todo) => (
                <TodoItem key={todo.id} todo={todo} onEdit={onEdit} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TodoList;

