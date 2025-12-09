import React, { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from './store/hooks';
import { fetchTodos, createTodo, updateTodo } from './store/todoSlice';
import { fetchCategories, createCategory, updateCategory } from './store/categorySlice';
import { Todo, Category, CreateTodoDto, CreateCategoryDto } from './types';
import TodoList from './components/TodoList';
import TodoForm from './components/TodoForm';
import CategoryForm from './components/CategoryForm';
import CategoryList from './components/CategoryList';
import FilterSortBar from './components/FilterSortBar';
import './App.css';

const App: React.FC = () => {
  const dispatch = useAppDispatch();
  const { loading: todosLoading, error: todosError } = useAppSelector((state) => state.todos);
  const { loading: categoriesLoading, error: categoriesError } = useAppSelector(
    (state) => state.categories
  );

  const [showTodoForm, setShowTodoForm] = useState(false);
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | undefined>();
  const [editingCategory, setEditingCategory] = useState<Category | undefined>();

  useEffect(() => {
    dispatch(fetchTodos());
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleCreateTodo = async (data: CreateTodoDto) => {
    await dispatch(createTodo(data));
    setShowTodoForm(false);
  };

  const handleUpdateTodo = async (data: CreateTodoDto) => {
    if (editingTodo) {
      await dispatch(updateTodo({ id: editingTodo.id, updates: data }));
      setEditingTodo(undefined);
      setShowTodoForm(false);
    }
  };

  const handleEditTodo = (todo: Todo) => {
    setEditingTodo(todo);
    setShowTodoForm(true);
  };

  const handleCreateCategory = async (data: CreateCategoryDto) => {
    await dispatch(createCategory(data));
    setShowCategoryForm(false);
  };

  const handleUpdateCategory = async (data: CreateCategoryDto) => {
    if (editingCategory) {
      await dispatch(updateCategory({ id: editingCategory.id, ...data }));
      setEditingCategory(undefined);
      setShowCategoryForm(false);
    }
  };

  const handleEditCategory = (category: Category) => {
    setEditingCategory(category);
    setShowCategoryForm(true);
  };

  const handleCancelTodoForm = () => {
    setShowTodoForm(false);
    setEditingTodo(undefined);
  };

  const handleCancelCategoryForm = () => {
    setShowCategoryForm(false);
    setEditingCategory(undefined);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Todo App</h1>
        <p>Manage your tasks across multiple categories</p>
      </header>

      <main className="app-main">
        {(todosError || categoriesError) && (
          <div className="error-banner">
            {todosError && <p>Error: {todosError}</p>}
            {categoriesError && <p>Error: {categoriesError}</p>}
          </div>
        )}

        <div className="app-content">
          <div className="main-section">
            <div className="section-header">
              <h2>Todos</h2>
              <button
                onClick={() => {
                  setEditingTodo(undefined);
                  setShowTodoForm(true);
                }}
                className="btn btn-primary"
              >
                + New Todo
              </button>
            </div>

            <FilterSortBar />

            {showTodoForm && (
              <div className="modal-overlay">
                <div className="modal">
                  <h3>{editingTodo ? 'Edit Todo' : 'Create New Todo'}</h3>
                  <TodoForm
                    todo={editingTodo}
                    onSubmit={editingTodo ? handleUpdateTodo : handleCreateTodo}
                    onCancel={handleCancelTodoForm}
                  />
                </div>
              </div>
            )}

            {todosLoading ? (
              <div className="loading">Loading todos...</div>
            ) : (
              <TodoList onEdit={handleEditTodo} />
            )}
          </div>

          <div className="sidebar">
            <div className="section-header">
              <h2>Categories</h2>
              <button
                onClick={() => {
                  setEditingCategory(undefined);
                  setShowCategoryForm(true);
                }}
                className="btn btn-primary"
              >
                + New Category
              </button>
            </div>

            {showCategoryForm && (
              <div className="modal-overlay">
                <div className="modal">
                  <h3>
                    {editingCategory ? 'Edit Category' : 'Create New Category'}
                  </h3>
                  <CategoryForm
                    category={editingCategory}
                    onSubmit={editingCategory ? handleUpdateCategory : handleCreateCategory}
                    onCancel={handleCancelCategoryForm}
                  />
                </div>
              </div>
            )}

            {categoriesLoading ? (
              <div className="loading">Loading categories...</div>
            ) : (
              <CategoryList onEdit={handleEditCategory} />
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;

