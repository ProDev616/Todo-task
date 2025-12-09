import { Router, Request, Response } from 'express';
import { db } from '../database';
import { validateCreateCategory } from '../middleware/validation';
import { CreateCategoryDto } from '../types';

const router = Router();

// Get all categories
router.get('/', (req: Request, res: Response) => {
  try {
    const categories = db.getAllCategories();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

// Get category by ID
router.get('/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const category = db.getCategoryById(id);

    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }

    res.json(category);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch category' });
  }
});

// Create category
router.post('/', validateCreateCategory, (req: Request, res: Response) => {
  try {
    const categoryData = req.body as CreateCategoryDto;

    // Check if category name already exists
    const existingCategories = db.getAllCategories();
    const nameExists = existingCategories.some(
      (cat) => cat.name.toLowerCase() === categoryData.name.trim().toLowerCase()
    );

    if (nameExists) {
      return res.status(409).json({ error: 'Category with this name already exists' });
    }

    const category = db.createCategory({
      name: categoryData.name.trim(),
      color: categoryData.color || '#3b82f6',
    });

    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create category' });
  }
});

// Update category
router.put('/:id', validateCreateCategory, (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, color } = req.body as CreateCategoryDto;

    // Check if another category with the same name exists
    const existingCategories = db.getAllCategories();
    const nameExists = existingCategories.some(
      (cat) => cat.id !== id && cat.name.toLowerCase() === name.trim().toLowerCase()
    );

    if (nameExists) {
      return res.status(409).json({ error: 'Category with this name already exists' });
    }

    const updatedCategory = db.updateCategory(id, {
      name: name.trim(),
      color: color || '#3b82f6',
    });

    if (!updatedCategory) {
      return res.status(404).json({ error: 'Category not found' });
    }

    res.json(updatedCategory);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update category' });
  }
});

// Delete category
router.delete('/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = db.deleteCategory(id);

    if (!deleted) {
      return res.status(400).json({ 
        error: 'Cannot delete category. It may not exist or has associated todos.' 
      });
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete category' });
  }
});

export default router;

