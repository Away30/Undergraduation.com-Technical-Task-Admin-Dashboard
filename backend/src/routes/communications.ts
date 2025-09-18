import { Router } from 'express';
import { DatabaseService } from '../services/database';
import { Communication, ApiResponse } from '../../../shared/types';

const router = Router();
const dbService = new DatabaseService();

// GET /api/communications/:studentId - Get student communications
router.get('/:studentId', async (req, res) => {
  try {
    const communications = await dbService.getStudentCommunications(req.params.studentId);

    const response: ApiResponse<Communication[]> = {
      success: true,
      data: communications
    };

    res.json(response);
  } catch (error) {
    console.error('Error fetching communications:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch communications'
    });
  }
});

// POST /api/communications - Add new communication
router.post('/', async (req, res) => {
  try {
    const communication = req.body;
    const id = await dbService.addCommunication(communication);

    const response: ApiResponse<{ id: string }> = {
      success: true,
      data: { id },
      message: 'Communication logged successfully'
    };

    res.status(201).json(response);
  } catch (error) {
    console.error('Error logging communication:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to log communication'
    });
  }
});

// POST /api/communications/trigger-email - Mock email trigger
router.post('/trigger-email', async (req, res) => {
  try {
    const { studentId, subject, content, type = 'follow_up' } = req.body;

    // Mock email sending - in real app, integrate with Customer.io
    console.log(`Mock email sent to student ${studentId}:`);
    console.log(`Subject: ${subject}`);
    console.log(`Content: ${content}`);

    // Log the communication
    const communication = {
      studentId,
      type: 'email' as const,
      direction: 'outbound' as const,
      subject,
      content,
      timestamp: new Date(),
      createdBy: 'System', // In real app, get from auth
      metadata: {
        emailId: `mock_${Date.now()}`,
        platform: 'customer.io'
      }
    };

    const id = await dbService.addCommunication(communication);

    const response: ApiResponse<{ id: string; mockSent: boolean }> = {
      success: true,
      data: { id, mockSent: true },
      message: 'Email triggered successfully (mock)'
    };

    res.json(response);
  } catch (error) {
    console.error('Error triggering email:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to trigger email'
    });
  }
});

export default router;