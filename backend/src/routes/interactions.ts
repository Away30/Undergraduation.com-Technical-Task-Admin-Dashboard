import { Router } from 'express';
import { DatabaseService } from '../services/database';
import { Interaction, ApiResponse } from '../../../shared/types';

const router = Router();
const dbService = new DatabaseService();

// GET /api/interactions/:studentId - Get student interactions
router.get('/:studentId', async (req, res) => {
  try {
    const interactions = await dbService.getStudentInteractions(req.params.studentId);

    const response: ApiResponse<Interaction[]> = {
      success: true,
      data: interactions
    };

    res.json(response);
  } catch (error) {
    console.error('Error fetching interactions:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch interactions'
    });
  }
});

// POST /api/interactions - Add new interaction
router.post('/', async (req, res) => {
  try {
    const interaction = req.body;
    const id = await dbService.addInteraction(interaction);

    const response: ApiResponse<{ id: string }> = {
      success: true,
      data: { id },
      message: 'Interaction added successfully'
    };

    res.status(201).json(response);
  } catch (error) {
    console.error('Error adding interaction:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to add interaction'
    });
  }
});

export default router;