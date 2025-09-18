import { Router } from 'express';
import { DatabaseService } from '../services/database';
import { InternalNote, ApiResponse } from '../../../shared/types';

const router = Router();
const dbService = new DatabaseService();

// GET /api/notes/:studentId - Get student notes
router.get('/:studentId', async (req, res) => {
  try {
    const notes = await dbService.getStudentNotes(req.params.studentId);

    const response: ApiResponse<InternalNote[]> = {
      success: true,
      data: notes
    };

    res.json(response);
  } catch (error) {
    console.error('Error fetching notes:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch notes'
    });
  }
});

// POST /api/notes - Add new note
router.post('/', async (req, res) => {
  try {
    const note = req.body;
    const id = await dbService.addNote(note);

    const response: ApiResponse<{ id: string }> = {
      success: true,
      data: { id },
      message: 'Note added successfully'
    };

    res.status(201).json(response);
  } catch (error) {
    console.error('Error adding note:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to add note'
    });
  }
});

// PUT /api/notes/:id - Update note
router.put('/:id', async (req, res) => {
  try {
    const updates = req.body;
    await dbService.updateNote(req.params.id, updates);

    const response: ApiResponse<void> = {
      success: true,
      message: 'Note updated successfully'
    };

    res.json(response);
  } catch (error) {
    console.error('Error updating note:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update note'
    });
  }
});

// DELETE /api/notes/:id - Delete note
router.delete('/:id', async (req, res) => {
  try {
    await dbService.deleteNote(req.params.id);

    const response: ApiResponse<void> = {
      success: true,
      message: 'Note deleted successfully'
    };

    res.json(response);
  } catch (error) {
    console.error('Error deleting note:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete note'
    });
  }
});

export default router;