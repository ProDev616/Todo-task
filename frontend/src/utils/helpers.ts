import { Todo, Category, FilterStatus, SortOption } from '../types';

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const formatDateTime = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const isOverdue = (dueDate: string): boolean => {
  return new Date(dueDate) < new Date() && new Date(dueDate).toDateString() !== new Date().toDateString();
};

export const filterTodos = (todos: Todo[], filter: FilterStatus): Todo[] => {
  switch (filter) {
    case 'active':
      return todos.filter((todo) => !todo.completed);
    case 'completed':
      return todos.filter((todo) => todo.completed);
    default:
      return todos;
  }
};

export const sortTodos = (todos: Todo[], sortBy: SortOption): Todo[] => {
  return [...todos].sort((a, b) => {
    const dateA = new Date(a[sortBy]).getTime();
    const dateB = new Date(b[sortBy]).getTime();
    return dateA - dateB;
  });
};

export const groupTodosByCategory = (todos: Todo[], categories: Category[]): Map<string, Todo[]> => {
  const grouped = new Map<string, Todo[]>();
  
  categories.forEach((category) => {
    grouped.set(category.id, []);
  });

  todos.forEach((todo) => {
    const categoryTodos = grouped.get(todo.categoryId) || [];
    categoryTodos.push(todo);
    grouped.set(todo.categoryId, categoryTodos);
  });

  return grouped;
};

export const getCategoryById = (categories: Category[], categoryId: string): Category | undefined => {
  return categories.find((cat) => cat.id === categoryId);
};

