import { Request, Response, NextFunction } from 'express';
import { CreateTodoDto, UpdateTodoDto, CreateCategoryDto } from '../types';

export const validateCreateTodo = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { title, description, dueDate, categoryId } = req.body as CreateTodoDto;

  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    return res.status(400).json({ error: 'Title is required and must be a non-empty string' });
  }

  if (!description || typeof description !== 'string' || description.trim().length === 0) {
    return res.status(400).json({ error: 'Description is required and must be a non-empty string' });
  }

  if (!dueDate || typeof dueDate !== 'string') {
    return res.status(400).json({ error: 'Due date is required and must be a valid date string' });
  }

  if (isNaN(Date.parse(dueDate))) {
    return res.status(400).json({ error: 'Due date must be a valid date' });
  }

  if (!categoryId || typeof categoryId !== 'string') {
    return res.status(400).json({ error: 'Category ID is required' });
  }

  next();
};

export const validateUpdateTodo = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const updates = req.body as UpdateTodoDto;

  if (updates.title !== undefined) {
    if (typeof updates.title !== 'string' || updates.title.trim().length === 0) {
      return res.status(400).json({ error: 'Title must be a non-empty string' });
    }
  }

  if (updates.description !== undefined) {
    if (typeof updates.description !== 'string' || updates.description.trim().length === 0) {
      return res.status(400).json({ error: 'Description must be a non-empty string' });
    }
  }

  if (updates.dueDate !== undefined) {
    if (typeof updates.dueDate !== 'string' || isNaN(Date.parse(updates.dueDate))) {
      return res.status(400).json({ error: 'Due date must be a valid date string' });
    }
  }

  if (updates.completed !== undefined && typeof updates.completed !== 'boolean') {
    return res.status(400).json({ error: 'Completed must be a boolean' });
  }

  next();
};

export const validateCreateCategory = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { name } = req.body as CreateCategoryDto;

  if (!name || typeof name !== 'string' || name.trim().length === 0) {
    return res.status(400).json({ error: 'Category name is required and must be a non-empty string' });
  }

  next();
};

