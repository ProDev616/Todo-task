import { Todo, Category } from './types';

// In-memory database
class Database {
  private todos: Map<string, Todo> = new Map();
  private categories: Map<string, Category> = new Map();
  private nextTodoId = 1;
  private nextCategoryId = 1;

  // Todo operations
  getAllTodos(): Todo[] {
    return Array.from(this.todos.values());
  }

  getTodoById(id: string): Todo | undefined {
    return this.todos.get(id);
  }

  createTodo(todo: Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>): Todo {
    const id = this.nextTodoId.toString();
    this.nextTodoId++;
    const now = new Date().toISOString();
    const newTodo: Todo = {
      ...todo,
      id,
      createdAt: now,
      updatedAt: now,
    };
    this.todos.set(id, newTodo);
    return newTodo;
  }

  updateTodo(id: string, updates: Partial<Todo>): Todo | null {
    const todo = this.todos.get(id);
    if (!todo) return null;

    const updatedTodo: Todo = {
      ...todo,
      ...updates,
      id,
      updatedAt: new Date().toISOString(),
    };
    this.todos.set(id, updatedTodo);
    return updatedTodo;
  }

  deleteTodo(id: string): boolean {
    return this.todos.delete(id);
  }

  // Category operations
  getAllCategories(): Category[] {
    return Array.from(this.categories.values());
  }

  getCategoryById(id: string): Category | undefined {
    return this.categories.get(id);
  }

  createCategory(category: Omit<Category, 'id' | 'createdAt'>): Category {
    const id = this.nextCategoryId.toString();
    this.nextCategoryId++;
    const now = new Date().toISOString();
    const newCategory: Category = {
      ...category,
      id,
      createdAt: now,
    };
    this.categories.set(id, newCategory);
    return newCategory;
  }

  updateCategory(id: string, updates: Partial<Category>): Category | null {
    const category = this.categories.get(id);
    if (!category) return null;

    const updatedCategory: Category = {
      ...category,
      ...updates,
      id,
    };
    this.categories.set(id, updatedCategory);
    return updatedCategory;
  }

  deleteCategory(id: string): boolean {
    // Check if any todos are using this category
    const todosUsingCategory = Array.from(this.todos.values()).some(
      (todo) => todo.categoryId === id
    );
    if (todosUsingCategory) {
      return false; // Cannot delete category with todos
    }
    return this.categories.delete(id);
  }

  // Initialize with default category
  initialize() {
    if (this.categories.size === 0) {
      this.createCategory({ name: 'General', color: '#3b82f6' });
    }
  }
}

export const db = new Database();

