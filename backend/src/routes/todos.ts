import { Router, Request, Response } from 'express';
import { db } from '../database';
import { validateCreateTodo, validateUpdateTodo } from '../middleware/validation';
import { CreateTodoDto, UpdateTodoDto } from '../types';

const router = Router();

// Get all todos
router.get('/', (req: Request, res: Response) => {
  try {
    const todos = db.getAllTodos();
    res.json(todos);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch todos' });
  }
});

// Get todo by ID
router.get('/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const todo = db.getTodoById(id);

    if (!todo) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    res.json(todo);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch todo' });
  }
});

// Create todo
router.post('/', validateCreateTodo, (req: Request, res: Response) => {
  try {
    const todoData = req.body as CreateTodoDto;

    // Verify category exists
    const category = db.getCategoryById(todoData.categoryId);
    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }

    const todo = db.createTodo({
      title: todoData.title.trim(),
      description: todoData.description.trim(),
      dueDate: todoData.dueDate,
      categoryId: todoData.categoryId,
      completed: false,
    });

    res.status(201).json(todo);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create todo' });
  }
});

// Update todo
router.put('/:id', validateUpdateTodo, (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body as UpdateTodoDto;

    // Verify category exists if categoryId is being updated
    if (updates.categoryId) {
      const category = db.getCategoryById(updates.categoryId);
      if (!category) {
        return res.status(404).json({ error: 'Category not found' });
      }
    }

    // Trim string fields if provided
    if (updates.title) updates.title = updates.title.trim();
    if (updates.description) updates.description = updates.description.trim();

    const updatedTodo = db.updateTodo(id, updates);

    if (!updatedTodo) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    res.json(updatedTodo);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update todo' });
  }
});

// Delete todo
router.delete('/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = db.deleteTodo(id);

    if (!deleted) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete todo' });
  }
});

export default router;

