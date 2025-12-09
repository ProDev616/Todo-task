import React from 'react';
import { Category } from '../types';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { deleteCategory } from '../store/categorySlice';

interface CategoryListProps {
  onEdit: (category: Category) => void;
}

const CategoryList: React.FC<CategoryListProps> = ({ onEdit }) => {
  const dispatch = useAppDispatch();
  const categories = useAppSelector((state) => state.categories.categories);

  const handleDelete = (category: Category) => {
    if (window.confirm(`Are you sure you want to delete the category "${category.name}"?`)) {
      dispatch(deleteCategory(category.id));
    }
  };

  if (categories.length === 0) {
    return (
      <div className="empty-state">
        <p>No categories found. Create your first category!</p>
      </div>
    );
  }

  return (
    <div className="category-list">
      {categories.map((category) => (
        <div key={category.id} className="category-item">
          <div
            className="category-color-indicator"
            style={{ backgroundColor: category.color || '#3b82f6' }}
          />
          <span className="category-name">{category.name}</span>
          <div className="category-actions">
            <button
              onClick={() => onEdit(category)}
              className="btn btn-sm btn-secondary"
            >
              Edit
            </button>
            <button
              onClick={() => handleDelete(category)}
              className="btn btn-sm btn-danger"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CategoryList;

