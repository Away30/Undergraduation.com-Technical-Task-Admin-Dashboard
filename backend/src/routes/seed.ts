import { Router } from 'express';
import { DatabaseService } from '../services/database';
import {
  generateMockStudent,
  generateMockInteraction,
  generateMockCommunication,
  generateMockNote,
  generateMockTask
} from '../utils/mockData';
import { ApiResponse } from '../../../shared/types';

const router = Router();
const dbService = new DatabaseService();

// POST /api/seed/students - Generate mock students
router.post('/students', async (req, res) => {
  try {
    const { count = 50 } = req.body;
    const studentIds: string[] = [];

    for (let i = 0; i < count; i++) {
      const student = generateMockStudent();
      const id = await dbService.createStudent(student);
      studentIds.push(id);
    }

    const response: ApiResponse<{ count: number; studentIds: string[] }> = {
      success: true,
      data: { count: studentIds.length, studentIds },
      message: `Generated ${studentIds.length} mock students`
    };

    res.json(response);
  } catch (error) {
    console.error('Error seeding students:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to seed students'
    });
  }
});

// POST /api/seed/interactions - Generate mock interactions
router.post('/interactions', async (req, res) => {
  try {
    const { studentId, count = 10 } = req.body;

    if (!studentId) {
      return res.status(400).json({
        success: false,
        error: 'studentId is required'
      });
    }

    const interactionIds: string[] = [];

    for (let i = 0; i < count; i++) {
      const interaction = generateMockInteraction(studentId);
      const id = await dbService.addInteraction(interaction);
      interactionIds.push(id);
    }

    const response: ApiResponse<{ count: number; interactionIds: string[] }> = {
      success: true,
      data: { count: interactionIds.length, interactionIds },
      message: `Generated ${interactionIds.length} mock interactions`
    };

    return res.json(response);
  } catch (error) {
    console.error('Error seeding interactions:', error);
    return res.status(500).json({
      success: false,
      error: 'Failed to seed interactions'
    });
  }
});

// POST /api/seed/full - Generate complete mock dataset
router.post('/full', async (req, res) => {
  try {
    const { studentCount = 50 } = req.body;
    let totalCreated = 0;

    // Generate students
    const studentIds: string[] = [];
    for (let i = 0; i < studentCount; i++) {
      const student = generateMockStudent();
      const id = await dbService.createStudent(student);
      studentIds.push(id);
      totalCreated++;
    }

    // Generate interactions, communications, notes, and tasks for each student
    for (const studentId of studentIds) {
      // 5-15 interactions per student
      const interactionCount = Math.floor(Math.random() * 10) + 5;
      for (let i = 0; i < interactionCount; i++) {
        const interaction = generateMockInteraction(studentId);
        await dbService.addInteraction(interaction);
        totalCreated++;
      }

      // 2-8 communications per student
      const commCount = Math.floor(Math.random() * 6) + 2;
      for (let i = 0; i < commCount; i++) {
        const communication = generateMockCommunication(studentId);
        await dbService.addCommunication(communication);
        totalCreated++;
      }

      // 0-3 notes per student (not all students have notes)
      const noteCount = Math.floor(Math.random() * 4);
      for (let i = 0; i < noteCount; i++) {
        const note = generateMockNote(studentId);
        await dbService.addNote(note);
        totalCreated++;
      }

      // 0-2 tasks per student
      const taskCount = Math.floor(Math.random() * 3);
      for (let i = 0; i < taskCount; i++) {
        const task = generateMockTask(studentId);
        await dbService.createTask(task);
        totalCreated++;
      }
    }

    const response: ApiResponse<{ totalRecords: number; studentCount: number }> = {
      success: true,
      data: { totalRecords: totalCreated, studentCount: studentIds.length },
      message: `Successfully seeded database with ${totalCreated} total records`
    };

    res.json(response);
  } catch (error) {
    console.error('Error seeding full dataset:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to seed full dataset'
    });
  }
});

export default router;