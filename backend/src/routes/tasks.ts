import { Router } from 'express';
import { DatabaseService } from '../services/database';
import { Task, ApiResponse } from '../../../shared/types';

const router = Router();
const dbService = new DatabaseService();

// GET /api/tasks/:studentId - Get student tasks
router.get('/:studentId', async (req, res) => {
  try {
    const tasks = await dbService.getStudentTasks(req.params.studentId);

    const response: ApiResponse<Task[]> = {
      success: true,
      data: tasks
    };

    res.json(response);
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch tasks'
    });
  }
});

// POST /api/tasks - Create new task
router.post('/', async (req, res) => {
  try {
    const task = req.body;
    const id = await dbService.createTask(task);

    const response: ApiResponse<{ id: string }> = {
      success: true,
      data: { id },
      message: 'Task created successfully'
    };

    res.status(201).json(response);
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create task'
    });
  }
});

// PUT /api/tasks/:id - Update task
router.put('/:id', async (req, res) => {
  try {
    const updates = req.body;
    await dbService.updateTask(req.params.id, updates);

    const response: ApiResponse<void> = {
      success: true,
      message: 'Task updated successfully'
    };

    res.json(response);
  } catch (error) {
    console.error('Error updating task:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update task'
    });
  }
});

export default router;